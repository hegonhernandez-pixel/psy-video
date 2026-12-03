#!/bin/sh
# Hook mdev opcional: solo registra add/remove. No ejecutar mount dentro de RUN de udev/mdev.
LOG=/var/log/psy-orch/usb-events.log
mkdir -p /var/log/psy-orch
printf '%s action=%s device=%s\n' "$(date -Iseconds 2>/dev/null || date)" "${ACTION:-unknown}" "${MDEV:-unknown}" >> "$LOG"
