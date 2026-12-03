# SliTaz integration pointer

The canonical SliTaz daemon, CLI, USB mount helper, resource profiles, BusyBox init script, cache prewarm tool, and optional Fedora systemd unit live in:

- https://github.com/hegonhernandez-pixel/CompressOS-HAL/tree/feature/slitaz-ai-job-orchestrator/modules/ai-orchestrator

This Psy Flow Studio repository contains only the Express bridge in server.ts and server/orchestrator.ts. It does not ship a second competing daemon.

Install the CompressOS-HAL module first, then configure the app process with:

    ORCH_SOCKET=/run/compresso/orch.sock
    COMPRESSO_OUTPUT_ROOT=/home/compresso-output
    REMOTION_PROJECT_DIR=/path/to/remotion-project
    REMOTION_RENDER_COMMAND=[JSON argv array with {PROJECT_JSON} and {OUTPUT_MP4} placeholders]

The app's generation routes use SDXL Turbo for environment images and Qwen Image for character references. Generated assets are served locally under /generated. The Remotion endpoint invokes only the administrator-configured CLI argv and reports an explicit configuration error when it is absent.

**No se garantiza el funcionamiento; se propone validar antes de implementar.** The target SliTaz installation must validate the model files, sd-cli arguments, USB mount, permissions, and Remotion entry point before enabling the full workflow.
