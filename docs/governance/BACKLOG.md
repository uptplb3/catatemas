# Lean backlog

No new scope or additional approval gate for routine technical decisions. All items below pending except documentation initialization.

| Priority | Item | Dependency / exit |
|---|---|---|
| P0 | CATAT-DOC-001 | Source checksums, exact tree verification, main commit verification; no implementation |
| P0 | CATAT-TQ-001 preflight | Codex access, source hash, isolated target plan, runtime capability inventory, minimum permissions; read-only |
| P0 | TQ-01 Auth & isolation | Separate execution approval; trusted caller/negative tests, safe sessions and isolation |
| P0 | TQ-02 Exact arithmetic/round-trip | Separate execution approval; local and live evidence distinguished; may overlap TQ-01 |
| P0 | TQ-03 Atomicity/concurrency | Relevant TQ-01/02 proof; atomic batch, stale write, reader |
| P0 | TQ-04 Recovery/fencing | TQ-03; guard/intent all phases, hidden retry, late duplicate, isolated recovery; no unsafe resume |
| P1 | TQ-05 first vertical slice | Critical TQ-01–04 proofs; synthetic BUY, reload, dashboard/holdings/history, no duplicate |
| P1 | Incremental features | After authorized slice: opening, sale, digital account, correction, goals, valuation; test relevant rules |
| P1 | TQ-06 release support | Mapping, source/license, migration inventory/backup/restore, zakat domain, UAT/performance |
| P1 | CATAT-INT-001 / UAT / release | All relevant gates and owner approval, actual source inventory; no assumed clean start |

Deferred: custom domain/hosting finalization (not blocker for isolated proof), multi-item and out-of-scope functionality per BASE/UX-SPEC. No public REST/gateway by default. No production promotion based solely on mock proof. Detailed original Q/AC identifiers and expected results remain in source specifications.
