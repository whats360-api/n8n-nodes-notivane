# Changelog

## 0.1.3 — 2026-12-16

Documentation release. The node code is unchanged from 0.1.2, so this is a
drop-in update.

- `docs/examples/notivane-workflow.json` is now an importable workflow:
  Notivane Trigger → Notivane Send Text. The old file used parameters the nodes
  do not have (`events` on the trigger, `recipient` on the node) and left the
  `sendUniversal` endpoint empty.
- README: the API reference links are explicit markdown links, so they render as
  clickable links on the npm page, and the importable example is linked from the
  example workflows section.

## 0.1.2 — 2026-12-15

First release published from GitHub Actions with an npm provenance statement,
as n8n requires for community nodes.

## 0.1.1 — 2026-12-15

Credential test against `GET /api/v1/instances`, and fixes to the send
operations.

## 0.1.0 — 2026-12-15

First public release: message, device and trigger nodes.
