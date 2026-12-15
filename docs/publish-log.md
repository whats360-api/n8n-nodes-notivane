# Publish log

## n8n community node

| Field | Value |
| --- | --- |
| Date | 2026-12-15 |
| Platform | npm registry (public) |
| Account | npm user `whats360`, registered to info@whats360.live |
| Package | `n8n-nodes-notivane` |
| Published version | 0.1.1 (2026-12-15T19:29:05Z) |
| Earlier versions | 0.1.0 (2026-12-15T19:26:50Z), 0.0.1 (2026-12-15T19:25:18Z, test publish) |
| Licence | MIT |
| Runtime dependencies | none |
| Package page | https://www.npmjs.com/package/n8n-nodes-notivane |
| Source repository | https://github.com/whats360-api/n8n-nodes-notivane |
| Documentation | https://github.com/whats360-api/n8n-nodes-notivane/tree/main/docs |
| Example workflow export | [docs/examples/notivane-workflow.json](examples/notivane-workflow.json) |
| CI run (lint, build, community package scan) | https://github.com/whats360-api/n8n-nodes-notivane/actions/runs/49618670618 |
| Verified-node application | n8n Creator Portal, submitted 2026-12-15 |

### User guides (PDF)

| Field | Value |
| --- | --- |
| Arabic guide | 2026-12-15, documents version 0.1.2 - `docs/ar/notivane-n8n-guide-ar.pdf` - https://github.com/whats360-api/n8n-nodes-notivane/blob/main/docs/ar/notivane-n8n-guide-ar.pdf |
| English guide | 2026-12-15, documents version 0.1.2 - `docs/en/notivane-n8n-guide-en.pdf` - https://github.com/whats360-api/n8n-nodes-notivane/blob/main/docs/en/notivane-n8n-guide-en.pdf |

### Secret indicators

Paths only, no values are stored in this repository.

| Secret | Where it lives |
| --- | --- |
| npm account password | Vault entry `npm - Whats360`, field `password` |
| npm recovery codes (5) | Vault entries `npm - Whats360 recovery code 1` to `npm - Whats360 recovery code 5`, field `password` |
| npm publish token (granular, publish, bypass 2FA, expires 2026-12-22) | automation secret store, never committed |
| GitHub write token used for commits | Vault entry `GitHub whats360-api token (Contents read+write)`, field `password` |
| Notivane API access token (runtime credential) | Vault entry `Whats360 API token (whats360user)`, field `password` |
