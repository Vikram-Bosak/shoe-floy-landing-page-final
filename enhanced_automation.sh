#!/bin/bash
# Enhanced Automation Script - Demonstrates n8n-like workflow concepts
# Features: conditional logic, retry mechanisms, detailed logging, error handling

LOG_FILE="/a0/usr/workdir/enhanced_automation.log"
TIMESTAMP="[$(date +'%Y-%m-%d %H:%M:%S')]"

# Function to log messages with timestamps
log_message() {
    echo "$TIMESTAMP $1" >> "$LOG_FILE"
}

# Function to check if a command succeeded
check_command() {
    if [ $? -eq 0 ]; then
        return 0
    else
        return 1
    fi
}

# Start automation
log_message "=== Enhanced Automation Started ==="
log_message "Checking system health..."

# Check disk space
DISK_USAGE=$(df /a0/usr/workdir | awk 'NR==2 {print $5}' | sed 's/%//')
log_message "Disk usage: ${DISK_USAGE}%"

if [ "$DISK_USAGE" -gt 90 ]; then
    log_message "WARNING: Disk usage is high (${DISK_USAGE}%)"
    # In a real n8n workflow, this might trigger a notification
else
    log_message "Disk usage is normal: ${DISK_USAGE}%"
fi

# Check if n8n is running
if pgrep -f "n8n" > /dev/null; then
    log_message "n8n is running"
else
    log_message "ERROR: n8n is not running"
    # In n8n, we might try to restart it or send alert
fi

# Enhanced file processing with retry logic
log_message "Processing files in workdir..."
MAX_RETRIES=3
RETRY_COUNT=0

while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
    if ls -la /a0/usr/workdir/ > /dev/null 2>&1; then
        log_message "Successfully accessed workdir contents"
        break
    else
        RETRY_COUNT=$((RETRY_COUNT + 1))
        log_message "Attempt $RETRY_COUNT failed to access workdir, retrying..."
        sleep 1
    fi
done

if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
    log_message "ERROR: Failed to access workdir after $MAX_RETRIES attempts"
fi

# List and process files
log_message "Directory contents:"
ls -la /a0/usr/workdir/ >> "$LOG_FILE" 2>&1

# Process log files if they exist
if [ -f "/a0/usr/workdir/automation.log" ]; then
    log_message "Found basic automation.log, processing..."
    LINES=$(wc -l < "/a0/usr/workdir/automation.log")
    log_message "Basic automation.log has $LINES lines"
    
    # Show last few lines
    log_message "Last 3 lines of automation.log:"
    tail -3 "/a0/usr/workdir/automation.log" >> "$LOG_FILE" 2>&1
else
    log_message "No automation.log found to process"
fi

# Check for n8n logs
if [ -f "/a0/usr/workdir/n8n.log" ]; then
    log_message "Checking n8n.log size..."
    LOG_SIZE=$(wc -c < "/a0/usr/workdir/n8n.log")
    log_message "n8n.log size: ${LOG_SIZE} bytes"
    
    if [ "$LOG_SIZE" -gt 1000000 ]; then  # > 1MB
        log_message "NOTICE: n8n.log is large (>1MB), consider rotation"
    fi
else
    log_message "n8n.log not found"
fi

# Simulate a conditional workflow
log_message "Running conditional workflow checks..."

# Check current hour for time-based actions
CURRENT_HOUR=$(date +%H)
log_message "Current hour: $CURRENT_HOUR"

if [ "$CURRENT_HOUR" -ge 9 ] && [ "$CURRENT_HOUR" -le 17 ]; then
    log_message "Within business hours (9AM-5PM)"
    # In n8n: might process business data, send reports, etc.
else
    log_message "Outside business hours"
    # In n8n: might do maintenance tasks, backups, etc.
fi

# Check for specific file types and process them
log_message "Checking for specific file types..."
FILE_COUNT=$(find /a0/usr/workdir -type f -name "*.sh" -o -name "*.log" -o -name "*.html" -o -name "*.js" -o -name "*.css" | wc -l)
log_message "Found $FILE_COUNT relevant files (scripts, logs, web files)"

# Final summary
log_message "=== Automation Summary ==="
log_message "Timestamp: $(date)"
log_message "Disk Usage: ${DISK_USAGE}%"
log_message "n8n Status: $(if pgrep -f "n8n" > /dev/null; then echo "Running"; else echo "Stopped"; fi)"
log_message "Files Processed: $FILE_COUNT"
log_message "Enhanced Automation Completed Successfully"
log_message ""

echo "Enhanced automation completed. Check $LOG_FILE for details."
