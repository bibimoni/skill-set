# skill-set

The agent skills and pi extensions I actually use, in one place. Works with Claude Code, pi, Codex and any agent that reads `SKILL.md` skills.

## Install

```bash
npx skills add bibimoni/skill-set            # pick skills interactively
npx skills add bibimoni/skill-set --global   # install for all projects
```

## Skills

| Skill | What it's for | Creator | Upstream |
| --- | --- | --- | --- |
| `grill-me` | Get grilled on a plan or idea | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) |
| `grilling` | Stress-test a plan or decision | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling) |
| `grill-with-docs` | Grilling that also writes ADRs and a glossary | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/grill-with-docs) |
| `implement` | Implement work from a spec or tickets | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement) |
| `implement-spec` | Implement the output of `to-spec` and `to-tickets` | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement-spec) |
| `pr` | Write a PR body | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/pr) |
| `retro` | Run a retro on a coding session | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/retro) |
| `to-questionnaire` | Turn an open decision into a questionnaire for someone else | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/to-questionnaire) |
| `to-spec` | Turn the conversation into a spec on the issue tracker | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-spec) |
| `to-tickets` | Break a plan into tracer-bullet tickets | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-tickets) |
| `wait-what` | Re-pitch a message that didn't land | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/wait-what) |
| `writing-great-skills` | Write and refine agent skills | [Matt Pocock](https://github.com/mattpocock) | [mattpocock/skills](https://github.com/mattpocock/skills/tree/1fc6573~1/skills/productivity/writing-great-skills) (since renamed `writing-for-agents`) |
| `guideme` | Get a step-by-step guide to a change so you write the code yourself | [Semyon Sinchenko](https://github.com/SemyonSinchenko) | [SemyonSinchenko/sem-skills](https://github.com/SemyonSinchenko/sem-skills/tree/main/guideme) |
| `ponytail` | Lazy senior dev mode: the smallest change that fully solves the task | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail) |
| `ponytail-review` | Review a change for bugs, security, load, missing tests, speed and bloat | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-review) |
| `ponytail-audit` | The same quality review for a whole repo, ranked | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-audit) |
| `ponytail-debt` | List every `shortcut:` comment as a debt ledger | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-debt) |
| `ponytail-gain` | Show ponytail's measured benchmark savings | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-gain) |
| `ponytail-help` | Quick reference for ponytail levels and commands | [Dietrich Gebert](https://github.com/DietrichGebert) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-help) |
| `pi-handoff` | Hand work to a pi agent in another Herdr pane | [bibimoni](https://github.com/bibimoni) | [bibimoni/pi-handoff](https://github.com/bibimoni/pi-handoff) |

## Pi extensions

| Extension | What it does | Creator |
| --- | --- | --- |
| [`no-sleep-timeout`](extensions/no-sleep-timeout.ts) | Blocks `sleep`, `timeout`/`gtimeout` and the bash tool's `timeout` parameter in foreground bash, and tells the agent to use background tasks (`bg_run`, `bg_logs`, `bg_result`) instead | [bibimoni](https://github.com/bibimoni) |

Install it in [pi](https://github.com/earendil-works/pi):

```bash
pi install git:github.com/bibimoni/skill-set
```

The block message points at `bg_run` and friends, which come from [`pi-background-tasks`](https://www.npmjs.com/package/pi-background-tasks), so install that too.

## Credits

- **[Matt Pocock](https://github.com/mattpocock)** wrote 12 of these skills, copied unchanged from [mattpocock/skills](https://github.com/mattpocock/skills) (snapshot as installed via skills.sh, 2026). They are MIT licensed; the original license and copyright notice are kept in [`licenses/mattpocock-skills.LICENSE`](licenses/mattpocock-skills.LICENSE). Go star his repo and get the latest versions there.
- **[Dietrich Gebert](https://github.com/DietrichGebert)** wrote the 6 `ponytail*` skills, copied unchanged from [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (npm `@dietrichgebert/ponytail` 5.3.3). They are MIT licensed; the original license and copyright notice are kept in [`licenses/ponytail.LICENSE`](licenses/ponytail.LICENSE). The full ponytail plugin also has hooks and a status band; install it from his repo to get those.
- **[Semyon Sinchenko](https://github.com/SemyonSinchenko)** wrote `guideme`, copied unchanged from [SemyonSinchenko/sem-skills](https://github.com/SemyonSinchenko/sem-skills). It is licensed under GPL-3.0, not MIT; the full license is kept in [`licenses/sem-skills.LICENSE`](licenses/sem-skills.LICENSE), and it stays under GPL-3.0 wherever you copy it.
- **[bibimoni](https://github.com/bibimoni)** wrote `pi-handoff` and the `no-sleep-timeout` pi extension.

## License

Each skill keeps its original creator's license. See [`LICENSE`](LICENSE) and [`licenses/`](licenses/).
