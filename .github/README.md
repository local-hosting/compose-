# CI

| Workflow | Role |
| --- | --- |
| [`ci.yml`](workflows/ci.yml) | Sibling `airlink` / `airframe` + `yarn ci` |
| [`guard-main.yml`](workflows/guard-main.yml) | reject direct pushes to `main` |

Do not push to `main`; open a PR instead. Toolchain: [`toolchain.json`](../toolchain.json) — kept in sync via `yarn verify:toolchain` (runs in `yarn ci`).