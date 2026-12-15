# CatatEmasku

Personal gold portfolio management — single owner, multi-device. Target: Google Apps Script HTML Service, native RPC, private Google Spreadsheet; six existing tabs, deterministic portfolio replay. Repository private; not a deployed application.

## Read first
- [AGENTS.md](AGENTS.md) — scope, authority and developer workflow.
- [CATAT-BASE-001](docs/baseline/CATAT-BASE-001.md) — business requirements and eight UX principles.
- [CATAT-UX-SPEC-001](docs/specifications/CATAT-UX-SPEC-001.md), [CATAT-DB-SPEC-001](docs/specifications/CATAT-DB-SPEC-001.md), [CATAT-API-SPEC-001](docs/specifications/CATAT-API-SPEC-001.md) — approved design baselines v1.0.0.
- [PROGRESS](docs/governance/PROGRESS.md), [DECISIONS](docs/governance/DECISIONS.md), [BACKLOG](docs/governance/BACKLOG.md), [RISK_REGISTER](docs/governance/RISK_REGISTER.md).
- [CATAT-TQ-001](docs/qualification/CATAT-TQ-001.md) and [TEST_REGISTER](docs/qualification/TEST_REGISTER.md) — qualification plan; all NOT RUN.
- [SHA256SUMS.txt](SHA256SUMS.txt) — seven unchanged handoff artifacts; run checksum validation from repo root.

## Current checkpoint
2026-12-13 WITA: design/documentation only. CATAT-DOC-001 initial commit ed89278744095d796a507cfc1d3e02b90afa6e7c established main; this integration follows it. All seven technical gates OPEN. 0/59 Q cases executed; all source acceptance cases NOT RUN. No production readiness or implementation claim. The TQ handoff's historical HTTP 404/empty-repo note is superseded by this repository initialization; retain the document byte-for-byte. Codex connection remains to be verified.

## References
[Current R06-R03](references/frontend/CatatEmasku_UX_Prototype_R06_R03.html) and [legacy R06](references/legacy/CatatEmasku_MomenEmas_R06.html) are unchanged historical prototype references, not deployable code. They contain illustrative demo records and legacy demo authentication; never treat them as user holdings or production credentials. Do not deploy or migrate them.

Next: read-only execution preflight for TQ-01/02, then separately authorized qualification in isolated fixture environment. No real data or remote resource creation without explicit authorization.

## Review branch checkpoint — 2026-12-15 WITA

On review/catat-tq-001a: execution preflight accepted; original Codex 22/22 local/simulation PASS; TQR-06 BigInt literal fix applied and independent 22/22 regression PASS; scratch marker/ACL metadata verified by connector. [Synchronization report](qualification/catat-tq-001a/evidence/SYNC-REPORT.md) is current evidence and supersedes stale preflight instructions above. No GAS live evidence, no Q closed, 7 gates OPEN; main unchanged. Next: verify existing GAS source/properties/authorized principal and test owner-only native RPC and V8 without writes. No production implementation or release.
