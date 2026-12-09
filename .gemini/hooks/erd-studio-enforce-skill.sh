#!/usr/bin/env bash
# <!-- erd-studio-harness: 51 -->
# ERD Studio — Gemini CLI pre-edit hook (BeforeTool), written by Set Up My AI Helper.
# Blocks the first edit to a .erd-studio file in each Gemini CLI session, so the
# erd-studio skill (the file-format rules) is loaded before anything is written.
# Every other call gets no decision, so Gemini CLI's normal permission flow
# decides: this hook only ever denies, it never approves an edit. It always
# exits 0, so a problem in it can never block a tool call.

deny='{"decision":"deny","reason":"ERD Studio: activate the erd-studio skill (file-format rules) before editing .erd-studio files, then retry. This is a one-time check per session — the erd-studio-setup walkthrough expects it."}'

pass() {
  printf '{}\n'
  exit 0
}

input="$(cat)"
# A string field's value, from the payload as sent. A path written inside a
# file's content or a patch body stays escaped (\"path\"), so it never reads
# as the file being edited.
field() {
  printf '%s' "$2" | grep -o "\"$1\" *: *\"[^\"]*\"" | head -1 | sed 's/.*: *"//;s/"$//'
}
# The Copilot CLI sends the tool's arguments as one JSON-encoded string:
# decode that string (and nothing else) once, so its fields read the same.
args="$(printf '%s' "$input" | grep -oE '"toolArgs" *: *"(\\.|[^"\\])*"' | head -1 | sed 's/^"toolArgs" *: *"//;s/"$//;s/\\\(.\)/\1/g')"

tool="$(field tool_name "$input")"
[ -n "$tool" ] || tool="$(field toolName "$input")"
case "$tool" in
  edit|create|write|str_replace_editor|str_replace|insert|apply_patch|create_file|edit_file|replace_string_in_file|multi_replace_string_in_file|insert_edit_into_file|Edit|Write|MultiEdit|write_file|replace) ;;
  *) pass ;;
esac

session="$(field session_id "$input")"
[ -n "$session" ] || session="$(field sessionId "$input")"
session="$(printf '%s' "$session" | tr -cd 'A-Za-z0-9._-')"
if [ -z "$session" ]; then
  # No session id (an older build): check once a day per project folder
  # instead, never once per machine.
  session="nosession-$(printf '%s' "$PWD" | cksum | cut -d' ' -f1)-$(date +%Y%m%d)"
fi

# Every path the call writes: the file_path / filePath / path fields, and the
# file headers of an apply_patch patch (a header starts the patch or a line;
# a body line starts with +, - or a space, so it never counts).
paths="$(
  for text in "$input" "$args"; do
    printf '%s' "$text" | grep -oE '"(file_path|filePath|path)" *: *"[^"]*"' | sed 's/.*: *"//;s/"$//'
    printf '%s' "$text" | grep -oE '(^|"|\\n)\*\*\* (Add|Update|Delete) File: [^"\\]*|(^|"|\\n)\*\*\* Move to: [^"\\]*' | sed 's/^.*\*\*\* [A-Za-z ]*: //'
  done
)"

# Only files inside .erd-studio/ count. modelling-approach.md is free-form
# notes with no file format, so it needs no skill loaded first.
hit=""
while IFS= read -r p; do
  p="$(printf '%s' "$p" | tr '\\' '/' | tr -s '/')"
  case "$p" in
    ".erd-studio/modelling-approach.md"|*/".erd-studio/modelling-approach.md") ;;
    ".erd-studio/"*|*/".erd-studio/"*) hit=1 ;;
  esac
done <<EOF
$paths
EOF
[ -n "$hit" ] || pass

tmp="$TMPDIR"
[ -n "$tmp" ] || tmp=/tmp
flag="$tmp/.erd-studio-skill-gemini-$session"
[ -f "$flag" ] && pass
# Deny only once the marker is written, so a read-only temp folder can never
# turn this into a deny on every edit.
touch "$flag" 2>/dev/null || pass
printf '%s\n' "$deny"
exit 0
