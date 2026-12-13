# CATAT-TQ-001 — Isolated Platform Qualification

| Field | Value |
|---|---|
| Version | 0.1.0 — execution handoff proposal |
| Date | 2026-12-13 WITA |
| Repository | uptplb3/catatemas |
| Status | READY FOR EXECUTION AUTHORIZATION; NOT RUN |
| Baseline | CATAT-BASE-001, CATAT-UX-SPEC-001, CATAT-DB-SPEC-001 v1.0.0, CATAT-API-SPEC-001 v1.0.0, R06-R03 |
| Authority | Product Owner: material decisions and execution authorization; Software Architect: delegated technical decisions and review; Codex: authorized technical execution |

## 1. Scope and boundaries

This document is a handoff, not a new design baseline. CATAT-API-SPEC-001 §§5–10 and source acceptance registers remain authoritative. Do not repeat discovery. Qualification must use synthetic fixtures and isolated targets only. No production access, real holdings, migration, secret disclosure, automatic deployment or platform replacement. Do not reduce security/integrity requirements for convenience. Authorization to document does not authorize qualification writes or creation of remote resources.

## 2. Execution preflight

Read repository metadata, default branch, HEAD, existing README/AGENTS/docs and working tree status. Validate exact source file fingerprints against SHA256SUMS.txt. Reconcile existing documentation without destructive edits. If repository or baseline access fails, report actual error and missing access. Prior ChatGPT connector metadata request returned HTTP 404 on 2026-12-13; Codex access is not yet verified. If repo is empty, report missing base; do not force a branch merge or overwrite an initial history.

Inventory capability only: local runtime/testing tools; authorization for isolated Apps Script project and scratch Spreadsheet; owner account and second test account/browser (no credentials in chat/repo); ability to use permitted Apps Script/Sheets API or manual owner-assisted test. Confirm environment target isolation and no additional cost without approval. No remote creation or deployment in preflight.

## 3. Minimum qualification sequence

| Packet | Original Q IDs (primary count) | Scope / evidence |
|---|---:|---|
| TQ-01 | 16 | Owner-only native RPC admission, trusted caller vs effective identity, anonymous/other-account denial, session lifecycle/revocation, protected dispatcher, dev/prod access boundaries. Minimal no-data shell. |
| TQ-02 | 8 | Local exact arithmetic fixture, V8 parser and RPC/Sheets literal text round-trip, null/zero, WITA, large intermediate, six-decimal weight, residual. Local portion can proceed in parallel with TQ-01 after code authorization. |
| TQ-03 | 7 | Small atomic scratch batch parent/detail/history/marker/revision; invalid subrequest, concurrent writer and consistent reader. Depends on relevant TQ-01/02 proof. |
| TQ-04 | 14 | Durable guard/intent, lost response, hidden retry, delayed duplicate, non-regressing markers, barrier, isolated restore. Depends on TQ-03. Storage-side metadata ID duplicate fence is a candidate only; qualify every relevant write phase, concurrency, marker retention, capacity and cleanup. No automatic barrier expiry. |
| TQ-05 | 12 | First isolated vertical slice: owner records synthetic BUY, persists, reloads, reads holdings/history/dashboard; extend to original Q and AC coverage. Depends on critical TQ-01–04 proofs. |
| TQ-06 | 2 | Release-support: market mapping/fallback, actual inventory after separate authorization, migration/backup/restore, conditional zakat, performance/usability and remaining ACs. Counts do not replace original ACs. |

59 original Q IDs are mapped in API-SPEC §10.6. All NOT RUN at handoff. No packet PASS from a partial experiment. Exact source AC/UXV expected results remain binding. A test that does not reproduce live provider behavior must be identified as a simulation; absence of observed late write alone is not proof of exclusion.

### First execution package after approval

- TQ-01: minimal no-data shell and guarded echo RPC; owner positive, anonymous and different account negative, missing identity deny; session expiry and revocation, direct invocation denial, test target isolation. Record browser/device and deployment version. Do not use demo auth or trust effective user alone. Owner-assisted browser checks if necessary.
- TQ-02: local synthetic domain fixture (0.1 + 0.2 g exact, 1 µg minimum, reject 7th fractional digit, half-up residual for Rp7m/3 pcs, large integer intermediate, unknown vs zero, signed P&L). Hosted V8 + RPC/Sheets round-trip and canonical string cells only in authorized isolated target. Use full API-SPEC/DB-SPEC relevant cases rather than claiming closure from examples alone.
- Stop after evidence report and review of remaining blockers. Do not advance to TQ-03/04 or production on unverified prerequisites. Report separately local, mocked and live evidence.

## 4. Evidence format

Every executed case: Q/AC ID, expected, actual, fixture/version/hash, Git SHA, runtime/deployment version, isolated target alias, timestamp, sanitized evidence path, PASS/FAIL/BLOCKED/NOT RUN, limitations. Report unresolved risks and next minimum action. No tokens, credentials, raw owner email or private holdings. Preserve original register IDs; do not turn NOT RUN into PASS because documentation exists. Result: GO / LIMITED GO (fixture-only) / NO-GO with basis; architect reviews actual logs/diff/evidence; Product Owner authorizes material changes or release.

## 5. Initial status

CATAT-DB-001 and CATAT-API-001 complete at design/document level, PASS WITH CONDITIONS. All seven gates OPEN: AUTH, NUMERIC, CONSISTENCY, MIGRATION, VALUATION, ZAKAT, UAT. Key blocker: safe uncertain commit / late duplicate exclusion; owner admission and revocation; exact serialization and target isolation. No qualification run. Custom domain deferred; actual browser inventory and standalone CATAT-UXP-001 unavailable separately (eight principles in BASE/UX-SPEC). No changes to schema (13 sheets/149 fields). No repository mutation or remote resources created by preparation of this handoff.
