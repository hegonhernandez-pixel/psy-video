# SliTaz Orchestrator — Psy Flow Studio

Integración opcional para ejecutar generación local y postproceso en SliTaz sin bloquear la interfaz de Psy Flow Studio.

## Diseño

- **CLI `orch-run`**: envía trabajos JSON por socket Unix; nunca construye comandos de shell.
- **`slitaz-orchd.js`**: valida el trabajo, comprueba USB/salida, aplica límites conservadores y ejecuta un proceso hijo.
- **Express**: la API web llama al mismo socket; la UI no necesita conocer detalles de Linux.
- **Perfiles**: `LLM_THINKING`, `HYBRID_IMAGE`, `FFMPEG_POST`.
- **SliTaz**: init script compatible con BusyBox; `mdev` solo registra eventos de inserción/extracción. No se presupone systemd.
- **systemd**: plantilla opcional para otras distribuciones. Socket activation solo se habilita donde systemd esté instalado y probado.

## Importante: límites reales

1. Un daemon Node que escucha un socket Unix consume memoria mientras está activo. No se promete 0 MB. El objetivo es un servicio pequeño, sin sondeo periódico en reposo.
2. No existe un límite universal de «20 % GTT» en FFmpeg/Vulkan. El perfil solo limita hilos, filtros y frames en vuelo; la memoria GTT se mide y se informa. No se escribe un supuesto flag `gtt_limit=20%`.
3. `taskset -c 0-5` no garantiza seis hilos y puede quitar CPU al escritorio. Por defecto se usa `nice` y `ionice`; el pinning es opt-in.
4. El daemon no cambia `vm.swappiness` global ni fuerza `HSA_OVERRIDE_GFX_VERSION`. Esos ajustes dependen del kernel/GPU y se deben validar por equipo.
5. La USB de modelos se monta en solo lectura con `ro,noatime,nodiratime`. Los resultados se escriben en disco persistente local, nunca en la USB de modelos.

## Instalación manual (SliTaz)

Requisitos: Node.js, utilidades `mount`, `umount`, `nice`, `ionice` (opcionales), `taskset` (solo si se habilita pinning), y el binario de inferencia instalado en el equipo.

1. Copia `orchd.js` a `/usr/local/sbin/slitaz-orchd.js`.
2. Copia `orch-run` a `/usr/local/bin/orch-run` y aplica `chmod +x`.
3. Crea `/var/lib/psy-orch`, `/var/log/psy-orch`, `/run/psy-orch` y configura permisos para el usuario que ejecutará Psy Flow Studio.
4. Ajusta `ORCH_ALLOWED_BINARIES` con rutas absolutas reales, separadas por dos puntos. No permitas binarios arbitrarios desde la API.
5. Inicia el daemon mediante el init script de tu instalación. Mantén el arranque manual hasta validar la ruta de montaje y los binarios.

## Primera prueba segura

```sh
orch-run --usb /mnt/models --profile LLM_THINKING --out /var/lib/psy-orch/test -- /usr/local/bin/llama-cli --version
```

Después prueba un trabajo real de imagen y, por separado, FFmpeg. No ejecutes las tres etapas simultáneamente en un equipo con RAM/swap limitadas.

## Cadena de producción recomendada

1. Planificación LLM → JSON de escenas.
2. Validación de esquema y referencias.
3. Generación de imágenes (una escena cada vez, salvo que la memoria disponible permita más).
4. Verificación de cada archivo y registro de metadatos.
5. Animación de clips (fase futura: Wan/I2V cuando esté instalado).
6. FFmpeg para normalizar clips y audio.
7. Remotion para composición final, con concurrencia 1 como valor inicial.
8. Verificación del MP4 y publicación/exportación manual.

Cada paso debe escribir a un directorio de trabajo propio y publicar su salida solo cuando la validación termine. La cola inicial es secuencial; no se habilita paralelismo GPU por defecto.

## Seguridad y recuperación

- El socket es `0660`, nunca `0666`.
- La API no acepta `binary` libre: el servidor debe escogerlo de una lista permitida.
- No montar dispositivos automáticamente desde una petición HTTP.
- No usar `SIGKILL` por ausencia de salida de consola solamente: el daemon considera el tiempo máximo del trabajo y el crecimiento de salida.
- Mantener logs rotables y comprobar `MemAvailable`, `SwapFree`, OOM y estado de salida.
- No activar el montaje automático `mdev` hasta confirmar el identificador exacto del dispositivo USB.

Consulta `profiles.json` para los valores iniciales y `orchd.js` para el protocolo.
