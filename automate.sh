#!/bin/bash
# Basic automation script: logs current date and lists files in workdir
LOG_FILE="/a0/usr/workdir/automation.log"
echo "[$(date)] Automation started" >> "$LOG_FILE"
echo "Current directory contents:" >> "$LOG_FILE"
ls -la /a0/usr/workdir >> "$LOG_FILE"
echo "[$(date)] Automation completed" >> "$LOG_FILE"
echo "Automation completed. Check $LOG_FILE for details."
