# CompressOS local generation integration

This branch connects the Psy Flow Studio Vite/Express application to the CompressOS-HAL AI orchestrator through a local Unix socket.

## Runtime variables

    ORCH_SOCKET=/run/compresso/orch.sock
    ORCH_REQUEST_TIMEOUT_MS=7200000
    OLLAMA_BASE_URL=http://127.0.0.1:11434
    OLLAMA_MODEL=<exact-model-tag-from-ollama-list>
    OLLAMA_TIMEOUT_MS=120000
    OLLAMA_NUM_CTX=2048
    OLLAMA_PREWARM_MIN_AVAILABLE_MIB=1024
    COMPRESSO_OUTPUT_ROOT=/home/compresso-output
    REMOTION_PROJECT_DIR=/path/to/the/remotion/project
    REMOTION_RENDER_COMMAND=["/usr/bin/node","/path/to/remotion/node_modules/@remotion/cli/cli.js","render","/path/to/remotion/src/index.ts","Main","{OUTPUT_MP4}","--props","{PROJECT_JSON}","--concurrency","1"]

REMOTION_RENDER_COMMAND is a JSON argv array, not a shell command. The server substitutes {PROJECT_JSON} and {OUTPUT_MP4}. Set the entry point, composition id and executable to the real Remotion project installed on this machine. This repository does not bundle the Remotion runtime itself. Use a small text model tag installed in Ollama (Qwen Text or Nemotron); keep Ollama to one loaded model and one parallel request on a low-memory machine.

## Local access and permissions

- The orchestrator socket is /run/compresso/orch.sock, mode 0660, group video by default.
- Add the user running the Express server to the video group, then restart that server so it receives the supplementary group.
- The API routes for generation, orchestration, rendering and generated files accept loopback requests only.
- Generated files are served from COMPRESSO_OUTPUT_ROOT under /generated and only to loopback clients.
- The orchestrator accepts only prewarm, generate and transcode operations. It does not accept arbitrary executable paths from the browser.

## Local generation flow

- Scene/background requests use the local SDXL Turbo profile.
- Character reference requests use the local Qwen Image profile.
- The selected model files and their exact paths must match the CompressOS model catalog.
- Generation outputs are written into COMPRESSO_OUTPUT_ROOT and returned as /generated/<filename>.
- Remotion rendering invokes the externally installed CLI with concurrency 1. The output MP4 is also written under COMPRESSO_OUTPUT_ROOT.

## Start order

1. Mount the model USB read-only using compresso-models-mount.
2. Start the CompressOS daemon using the SliTaz init script.
3. Run compresso-orch status and compresso-orch prewarm to warm Qwen Image plus its encoder/VAE files.
4. Start Ollama and set OLLAMA_MODEL to the exact installed Qwen Text or Nemotron tag. Call POST /api/orchestrator/jobs with {\"action\":\"prewarm\"} to load it with keep_alive=-1.
5. Start Psy Flow Studio with the environment above and confirm the orchestrator/Ollama status in the UI.
6. Generate one SDXL Turbo still, then one Qwen Image reference.
7. Configure the Remotion command and render a short composition.

No fake remote video is returned by the render endpoint. If Remotion is not configured, the API reports that state.

**No se garantiza el funcionamiento; se propone validar antes de implementar.** Check the actual local model CLI arguments and Remotion entry point on the target machine before enabling the full workflow.
