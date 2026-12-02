#!/usr/bin/env bash
# Print pane ids of pi agents, same tab as this pane first. Usage: find_pi_pane.sh [--all]
set -euo pipefail
[ "${HERDR_ENV:-}" = 1 ] || { echo "not inside herdr (HERDR_ENV unset)" >&2; exit 1; }
herdr pane list | jq -r --arg tab "${HERDR_TAB_ID:-}" --arg all "${1:-}" '
  .result.panes[] | select(.agent == "pi")
  | select($all == "--all" or .tab_id == $tab)
  | "\(.pane_id)\t\(.agent_status)\t\(.tab_id)\t\(.cwd)"'
