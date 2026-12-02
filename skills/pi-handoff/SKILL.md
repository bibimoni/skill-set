---
name: pi-handoff
description: Hand work to a pi coding agent running in another Herdr pane, wait for it in the background, and read its result. Use whenever the user says to "ask/tell/connect to the pi agent", "use herdr to send this to pi", "let pi (or kimi via pi) implement it", or otherwise wants another pane's agent to do the work while you review — even if they don't say "herdr" explicitly but a pi pane exists in this Herdr session.
compatibility: Requires running inside Herdr (HERDR_ENV=1), the herdr CLI, and jq.
---

# Pi handoff over Herdr

You stay the lead/reviewer; the pi agent does the implementation. The handoff is a
short prompt that points at files, a background wait, and a report file you read back.

## 1. Find the pane

```bash
scripts/find_pi_pane.sh        # pi panes in this tab
scripts/find_pi_pane.sh --all  # every tab
```

Output: `pane_id  status  tab_id  cwd`. "This pane's pi agent" means the one in the same
tab (`$HERDR_TAB_ID`). If several match, pick the one whose cwd is the repo; if none,
tell the user rather than starting one. To confirm the model (e.g. the user asked for
kimi), read the footer: `herdr agent read <pane> --lines 5`.

Only prompt an `idle`/`done` agent. A `blocked` agent rejects input; a `working` one is
busy with someone else's turn — tell the user instead of interrupting.

## 2. Write the prompt

Pi starts with none of your context, so the prompt must stand alone — but keep it short
by pointing at files instead of pasting them. Put the spec/plan/tickets in a file first
(scratchpad is fine; pi runs as the same user). Cover:

- **Role**: "You are the implementer; I (Claude, pane `$HERDR_PANE_ID`) review."
- **Pointers**: absolute paths to spec/tickets/notes; the branch to build on.
- **Scope**: exactly which ticket/step now. One reviewable unit per handoff, so you can
  check each before the next starts.
- **How**: delegation the user asked for (e.g. "dispatch a kimi subagent"), test-first if
  wanted, the user's code-quality rules.
- **Isolation**: work in its own git worktree/branch; do not touch your checkout — you
  are both in the same repo and a shared working tree corrupts both sessions.
- **Report + stop**: write a report to a given absolute path (branch, commits, test
  commands and results, anything skipped), then stop and don't merge. A file survives
  terminal scrollback and gives you something exact to review.

Example:

```
You are the implementation lead; I (Claude pane w2:pBK) review. Spec: /abs/spec.md.
Tickets and working rules: /abs/tickets.md (read both). Branch: feat/x (exists).
Do ticket T1 only: dispatch a kimi subagent to implement it test-first in its own
worktree. Don't touch /home/me/repo (I'm in it). When done, write /abs/report-T1.md
(branch, commits, tests run + results, skipped) and stop; don't merge.
```

## 3. Send and confirm it started

```bash
herdr agent prompt <pane> "$PROMPT" --wait --until working --timeout 20000
```

`agent_status: working` in the reply means it was accepted. `agent_prompt_stalled` or
`agent_blocked` means it wasn't — read the pane (`herdr agent read <pane> --lines 40`)
to see why.

## 4. Wait in the background

Run with `run_in_background: true` so you are re-invoked when pi finishes (don't poll):

```bash
herdr agent wait <pane> --until idle --until done --until blocked --timeout 3600000
herdr agent read <pane> --lines 40
```

Meanwhile tell the user briefly what was handed off and that you'll review on completion.

## 5. Review, then direct the next step

When the wait returns: if `blocked`, read the pane — pi is asking a question; answer it
with another `agent prompt` if you can, else ask the user. Otherwise read the report
file, then check the work yourself (diff the branch, run the tests) rather than trusting
the report. Send follow-ups the same way: "fix A and B, update the report, stop" or
"merge T1 into <branch>, then start T2/T3 in parallel".
