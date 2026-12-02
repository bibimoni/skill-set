# pi-handoff

An agent skill for handing implementation work to a [pi](https://github.com/earendil-works/pi) coding agent in another Herdr pane, waiting in the background, and reviewing the result.

## Install

```bash
npx skills add bibimoni/pi-handoff
```

Add `--global` to install for all projects, or `--agent pi` to install only for pi.

## Requirements

- Herdr, with the `herdr` CLI available
- `jq`
- A pi agent running in another Herdr pane

After installing, ask your agent to hand work to the pi agent in Herdr. In agents that support skill commands, you can also invoke `/skill:pi-handoff`.
