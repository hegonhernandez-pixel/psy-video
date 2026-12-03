import net from "node:net";

export type OrchProfile = "LLM_THINKING" | "HYBRID_IMAGE" | "FFMPEG_POST";

export interface OrchJob {
  usbPath: string;
  profile: OrchProfile;
  outputDir: string;
  binary: string;
  args: string[];
  pinCpu?: boolean;
}

export function submitOrchJob(job: OrchJob): Promise<Record<string, unknown>> {
  const socketPath = process.env.ORCH_SOCKET || "/run/psy-orch/orchd.sock";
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
    client.setTimeout(Number(process.env.ORCH_REQUEST_TIMEOUT_MS || 7_200_000));
    client.on("connect", () => client.end(JSON.stringify(job) + "\n"));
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
