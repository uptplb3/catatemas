# Lean backlog

No new scope or additional approval gate for routine technical decisions. CATAT-DOC-001 completed at documentation level. Statuses updated on review branch 2026-12-15; main baseline unchanged.

| Priority | Item | Dependency / exit |
|---|---|---|
| DONE | CATAT-DOC-001 | Integration commit 08820b007021650c4e3d88aad32561021fd40294 verified: 15/15 file paths and blob SHAs, 7/7 exact source blobs, 59/59 Q rows NOT RUN |
| DONE | CATAT-TQ-001 preflight | Accepted LIMITED GO; original Codex report and 7/7 checksum evidence |
| DONE | CATAT-TQ-001A source/evidence sync | TQR-06 literal-only patch; 22/22 independent local/simulation regression; evidence and governance reconciled |
| P0 ACTIVE | Existing GAS readiness | Confirm authenticated access, exact patched source, service/manifest, property presence and isolation; do not recreate |
| P0 BLOCKED | TQ-01 Auth & isolation | Live caller/negative tests, safe sessions, effective permissions and native RPC; local/simulation PASS only |
| P0 BLOCKED | TQ-02 Exact arithmetic/round-trip | Local and simulation PASS; GAS V8 probe before writes, hosted round-trip after caller/target/ACL proof |
| P0 | TQ-03 Atomicity/concurrency | Relevant TQ-01/02 proof; atomic batch, stale write, reader |
| P0 | TQ-04 Recovery/fencing | TQ-03; guard/intent all phases, hidden retry, late duplicate, isolated recovery; no unsafe resume |
| P1 | TQ-05 first vertical slice | Critical TQ-01–04 proofs; synthetic BUY, reload, dashboard/holdings/history, no duplicate |
| P1 | Incremental features | After authorized slice: opening, sale, digital account, correction, goals, valuation; test relevant rules |
| P1 | TQ-06 release support | Mapping, source/license, migration inventory/backup/restore, zakat domain, UAT/performance |
| P1 | CATAT-INT-001 / UAT / release | All relevant gates and owner approval, actual source inventory; no assumed clean start |

Deferred: custom domain/hosting finalization (not blocker for isolated proof), multi-item and out-of-scope functionality per BASE/UX-SPEC. No public REST/gateway by default. No production promotion based solely on mock proof. Detailed original Q/AC identifiers and expected results remain in source specifications.

See [sync report](../../qualification/catat-tq-001a/evidence/SYNC-REPORT.md). Keep enable flag false until hosted write prerequisites. Source & evidence sync does not authorize new resource, deployment or main merge. 24 Q IDs blocked for closure, 35 not run; no gate closure.
