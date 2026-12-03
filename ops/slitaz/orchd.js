#!/usr/bin/env node
'use strict';
const net = require('node:net');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const SOCKET = process.env.ORCH_SOCKET || '/run/psy-orch/orchd.sock';
const LOG = process.env.ORCH_LOG || '/var/log/psy-orch/orchd.log';
const ALLOWED = (process.env.ORCH_ALLOWED_BINARIES || '/usr/local/bin/llama-cli:/usr/local/bin/sd-cli:/usr/bin/ffmpeg')
  .split(':').filter(Boolean).map(p => path.resolve(p));
const PROFILES = {
  LLM_THINKING: { nice: 10, ioniceClass: 2, ioniceLevel: 4, maxRuntimeMs: 15 * 60e3 },
  HYBRID_IMAGE: { nice: 5, ioniceClass: 2, ioniceLevel: 4, maxRuntimeMs: 60 * 60e3 },
  FFMPEG_POST: { nice: 10, ioniceClass: 2, ioniceLevel: 4, maxRuntimeMs: 2 * 60 * 60e3, threads: 6 }
};
let busy = false;

function log(message) {
  const line = new Date().toISOString() + ' ' + message + '\n';
  try { fs.mkdirSync(path.dirname(LOG), { recursive: true }); fs.appendFileSync(LOG, line); }
  catch { process.stderr.write(line); }
}
function fail(message) { return { status: 'ERROR', error: message }; }
function safePath(p) {
  if (typeof p !== 'string' || !path.isAbsolute(p) || p.includes('\0')) throw new Error('Se requiere una ruta absoluta.');
  return path.resolve(p);
}
function resolveUsb(p) {
  const input = safePath(p);
  if (!fs.existsSync(input) || !fs.statSync(input).isDirectory()) throw new Error('La ruta USB no está montada como directorio.');
  const mounts = fs.readFileSync('/proc/mounts', 'utf8').split('\n');
  const entry = mounts.find(line => line.split(' ')[1] === input);
  if (!entry) throw new Error('La ruta indicada no aparece montada en /proc/mounts.');
  if (!entry.split(' ')[3].split(',').includes('ro')) throw new Error('La USB debe estar montada en solo lectura (ro).');
  return input;
}
function collectFiles(dir) {
  const found = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isFile()) found.push({ path: full, size: fs.statSync(full).size });
  }
  return found;
}
async function runJob(job) {
  if (busy) throw new Error('El orquestador está ocupado; reintenta cuando termine el trabajo actual.');
  busy = true;
  try {
    if (!job || !Array.isArray(job.args) || typeof job.binary !== 'string') throw new Error('Payload inválido.');
    const profile = PROFILES[job.profile];
    if (!profile) throw new Error('Perfil desconocido.');
    const binary = safePath(job.binary);
    if (!ALLOWED.includes(binary)) throw new Error('Binario fuera de la lista permitida: ' + binary);
    if (!fs.existsSync(binary) || !fs.statSync(binary).isFile()) throw new Error('El binario no existe.');
    const usb = resolveUsb(job.usbPath);
    const outputDir = safePath(job.outputDir);
    fs.mkdirSync(outputDir, { recursive: true });
    const args = job.args.map(arg => {
      if (typeof arg !== 'string') throw new Error('Todos los argumentos deben ser texto.');
      return arg.replaceAll('{USB}', usb);
    });
    if (job.profile === 'FFMPEG_POST') {
      if (!args.includes('-threads')) args.unshift('-threads', '6');
      if (!args.includes('-filter_threads')) args.unshift('-filter_threads', '2');
    }

    const before = new Map(collectFiles(outputDir).map(f => [f.path, f.size]));
    const started = Date.now();
    const commandArgs = [];
    let command = binary;
    // Prioridad baja para no monopolizar el escritorio; nunca se usa shell.
    const nicePath = fs.existsSync('/usr/bin/nice') ? '/usr/bin/nice' : (fs.existsSync('/bin/nice') ? '/bin/nice' : null);
    if (nicePath) { command = nicePath; commandArgs.push('-n', String(profile.nice), binary); }
    else commandArgs.push(binary);
    commandArgs.push(...args);
    if (job.pinCpu === true && job.profile === 'FFMPEG_POST') {
      const tasksetPath = fs.existsSync('/usr/bin/taskset') ? '/usr/bin/taskset' : (fs.existsSync('/bin/taskset') ? '/bin/taskset' : null);
      if (tasksetPath) {
        const tasksetArgs = ['-c', process.env.ORCH_FFMPEG_CPUS || '0-5', command, ...commandArgs];
        command = tasksetPath;
        commandArgs.splice(0, commandArgs.length, ...tasksetArgs);
      } else {
        throw new Error('Se solicitó pinning CPU, pero taskset no está instalado.');
      }
    }

    log('START profile=' + job.profile + ' binary=' + binary + ' out=' + outputDir);
    const child = spawn(command, commandArgs, { cwd: outputDir, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...(job.extraEnv || {}) } });
    let stderr = '';
    child.stderr.on('data', chunk => { stderr = (stderr + chunk.toString()).slice(-8000); });
    child.stdout.on('data', chunk => log('STDOUT ' + chunk.toString().trim().slice(0, 500)));
    const exitCode = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => { child.kill('SIGTERM'); setTimeout(() => child.kill('SIGKILL'), 5000).unref(); reject(new Error('Tiempo máximo excedido; proceso terminado.')); }, profile.maxRuntimeMs);
      child.on('error', err => { clearTimeout(timer); reject(err); });
      child.on('close', code => { clearTimeout(timer); resolve(code); });
    });
    if (exitCode !== 0) throw new Error('Proceso terminó con código ' + exitCode + '. ' + stderr.slice(-2000));
    const outputs = collectFiles(outputDir).filter(f => f.size > 2048 && (!before.has(f.path) || before.get(f.path) !== f.size));
    if (!outputs.length) throw new Error('No se detectaron archivos nuevos o modificados mayores de 2 KB.');
    log('DONE profile=' + job.profile + ' elapsed_ms=' + (Date.now() - started) + ' files=' + outputs.length);
    return { status: 'OK', profile: job.profile, elapsedMs: Date.now() - started, usbMount: usb, files: outputs };
  } finally { busy = false; }
}

const server = net.createServer(socket => {
  socket.setEncoding('utf8');
  let buffer = '';
  socket.on('data', chunk => {
    buffer += chunk;
    if (buffer.length > 1024 * 1024) { socket.end(JSON.stringify(fail('Payload demasiado grande.')) + '\n'); return; }
    const newline = buffer.indexOf('\n');
    if (newline < 0) return;
    const raw = buffer.slice(0, newline);
    buffer = '';
    let job;
    try { job = JSON.parse(raw); }
    catch { socket.end(JSON.stringify(fail('JSON inválido.')) + '\n'); return; }
    runJob(job).then(result => socket.end(JSON.stringify(result) + '\n'))
      .catch(err => { log('ERROR ' + err.message); socket.end(JSON.stringify(fail(err.message)) + '\n'); });
  });
});
server.on('error', err => { log('FATAL ' + err.message); process.exit(1); });
fs.mkdirSync(path.dirname(SOCKET), { recursive: true });
try { if (fs.existsSync(SOCKET)) fs.unlinkSync(SOCKET); } catch {}
server.listen(SOCKET, () => {
  try { fs.chmodSync(SOCKET, 0o660); } catch {}
  log('READY socket=' + SOCKET + ' allowed=' + ALLOWED.join(','));
});
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => {
  try { fs.unlinkSync(SOCKET); } catch {}
  process.exit(0);
}));
