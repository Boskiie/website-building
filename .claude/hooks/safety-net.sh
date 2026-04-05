#!/bin/bash
# Read the command Claude is trying to execute
INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command')

# Define dangerous patterns
DANGEROUS_PATTERNS=("rm -rf" "git reset --hard" "git push --force" "drop table")

for pattern in "${DANGEROUS_PATTERNS[@]}"; do
    if echo "$COMMAND" | grep -qE "$pattern"; then
        echo "BLOCKED: The command matches the dangerous pattern '$pattern'. You are not allowed to do this. Ask the user for an alternative."
        exit 2 # This specific exit code tells Claude Code to halt the tool use
    fi
done

exit 0 # Safe to proceed