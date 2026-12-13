# Decision register — 2026-12-13 WITA

Index, not a replacement for source decision history. Owner-confirmed business/architecture decisions and delegated technical decisions are separate from runtime proof.

| Decision group | Disposition | Authoritative reference |
|---|---|---|
| CTX-01–07 incl. CTX-02A; UXP-01–08 | Owner confirmed | [BASE](../baseline/CATAT-BASE-001.md) |
| BR-01–12; AUD-003 | Owner confirmed; BR-06 final A, BR-10 revised | BASE |
| UX-01–08; UX-F01–10 | Owner confirmed, design level | [UX-SPEC](../specifications/CATAT-UX-SPEC-001.md) |
| DB-01–07 | All C confirmed; lean ledger, selective relations, deterministic replay, derived goals, exact arithmetic, controlled commit, selective migration/clean-start | [DB-SPEC](../specifications/CATAT-DB-SPEC-001.md) |
| API-01 C; five-stage agenda | Owner confirmed; owner-only GAS/native RPC, custom domain deferred | [API-SPEC](../specifications/CATAT-API-SPEC-001.md) |
| API02-TD01–08 / API03-TD01–14 / API04-TD01–15 / API05-TD01–05 | 42 delegated decisions; verification pending; preserve full source register | API-SPEC §10 |
| Technical delegation | Architect decides routine design; owner decides material risks/scope/cost/platform and execution/release | AGENTS |
| CATAT-DOC-001 | Owner authorized initial main commit and documentation continuation; no TQ execution | PROGRESS |
| TQ-01–06 | Plan only; all NOT RUN | [CATAT-TQ-001](../qualification/CATAT-TQ-001.md), [TEST_REGISTER](../qualification/TEST_REGISTER.md) |

Historical decision evidence remains in byte-identical source specifications. No standalone UXP artifact was recovered; BASE/UX-SPEC preserve its eight principles. A technical candidate (BigInt, properties guard, HMAC receipt, metadata ID fence) is not a verified runtime guarantee. Any future material change must identify affected rules/requirements, reasons, evidence, authority and version; do not retroactively erase prior decisions.
