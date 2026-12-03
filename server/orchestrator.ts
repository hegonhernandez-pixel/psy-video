import net from "node:net";

export type OrchRequest =
  | { action: "status" | "prewarm" }
  | { action: "generate"; profile: string; args: string[] }
  | { action: "transcode"; input: string; output: string };

export function submitOrchRequest(payload: OrchRequest, timeoutOverrideMs?: number): Promise<Record<string, unknown>> {
  const socketPath = process.env.ORCH_SOCKET || "/run/compresso/orch.sock";
  const timeoutMs = timeoutOverrideMs ?? Number(process.env.ORCH_REQUEST_TIMEOUT_MS || 7_200_000);
  return new Promise((resolve, reject) => {
    const client = net.createConnection(socketPath);
    let response = "";
    let settled = false;
    const finish = (error?: Error, value?: Record<string, unknown>) => {
      if (settled) return;
      settled = true;
      client.destroy();
      if (error) reject(error);
      else resolve(value || {});
    };
    client.setTimeout(timeoutMs);
    client.on("connect", () => client.end(JSON.stringify(payload) + "\n"));
    client.on("data", chunk => {
      response += chunk.toString();
      if (response.length > 1024 * 1024) finish(new Error("Respuesta del orquestador demasiado grande."));
    });
    client.on("end", () => {
      try { finish(undefined, JSON.parse(response.trim())); }
      catch { finish(new Error("Respuesta JSON inválida del orquestador.")); }
    });
    client.on("timeout", () => finish(new Error("Tiempo de espera agotado al ejecutar el trabajo.")));
    client.on("error", error => finish(new Error("Orquestador no disponible: " + error.message)));
  });
}
