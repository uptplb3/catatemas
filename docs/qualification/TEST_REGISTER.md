# Qualification and acceptance register

2026-12-13 WITA. Exact 59 original Q rows copied from API-SPEC §10.6; primary mapping only, overlapping acceptance cases remain authoritative. Original mapping preserved. Review checkpoint 2026-12-15: TQ-01/02 BLOCKED for closure (hosted NOT RUN; local/simulation evidence available); TQ-03–06 NOT RUN.

| ID | Qualification | Expected evidence | Primary packet | Status |
|---|---|---|---|---|
| AQ-01 | Owner-only admission | Owner allowed; other account/anonymous denied | TQ-01 | BLOCKED |
| AQ-02 | Native RPC | HP/PC request-response | TQ-01 | BLOCKED |
| AQ-03 | HTML Service compatibility | R06-R03 key functions adaptable | TQ-05 | NOT RUN |
| AQ-04 | Session lifecycle | Safe session and logout | TQ-01 | BLOCKED |
| AQ-05 | Public market access | Public data without ledger disruption | TQ-06 | NOT RUN |
| AQ-06 | Exact serialization | Canonical integers/null/dates preserved | TQ-02 | BLOCKED |
| AQ-07 | Atomic persistence | Facts + metadata committed together | TQ-03 | NOT RUN |
| AQ-08 | Concurrency | No oversell/lost update | TQ-03 | NOT RUN |
| AQ-09 | Uncertain commit | Timeout/retry/late write/recovery controlled | TQ-04 | NOT RUN |
| AQ-10 | Environment isolation | Test cannot modify production | TQ-01 | BLOCKED |
| AUTH-Q01 | Owner identity | Correct owner allowed | TQ-01 | BLOCKED |
| AUTH-Q02 | Anonymous | Denied | TQ-01 | BLOCKED |
| AUTH-Q03 | Other Google account | Denied | TQ-01 | BLOCKED |
| AUTH-Q04 | Missing caller identity | Denied | TQ-01 | BLOCKED |
| AUTH-Q05 | Private RPC without session | Denied | TQ-01 | BLOCKED |
| AUTH-Q06 | Forged/expired token | Denied | TQ-01 | BLOCKED |
| AUTH-Q07 | Token after logout | Denied server-side | TQ-01 | BLOCKED |
| AUTH-Q08 | Logout one device | Other device still valid | TQ-01 | BLOCKED |
| AUTH-Q09 | Direct persistence call | No direct access | TQ-01 | BLOCKED |
| AUTH-Q10 | Logout during commit | No duplicate/lost fact | TQ-04 | NOT RUN |
| AUTH-Q11 | Late private response | No refill after logout | TQ-05 | NOT RUN |
| AUTH-Q12 | Frontend/storage/log inspection | No unauthorized secret/token | TQ-01 | BLOCKED |
| AUTH-Q13 | Dev accesses production | Denied by tested boundary | TQ-01 | BLOCKED |
| API-Q01 | Protected RPC dispatch | Unknown operations/internal calls denied | TQ-01 | BLOCKED |
| API-Q02 | Request validation | Invalid fields/types/enums rejected | TQ-05 | NOT RUN |
| API-Q03 | Exact serialization | Weight/amount/null/date round-trip | TQ-02 | BLOCKED |
| API-Q04 | Purchase command | Master + transaction logical commit | TQ-05 | NOT RUN |
| API-Q05 | Historical sale | Eligible effective position | TQ-05 | NOT RUN |
| API-Q06 | Conditional allocation | Choice only when needed | TQ-05 | NOT RUN |
| API-Q07 | Material correction | Accurate nonmutating preview | TQ-05 | NOT RUN |
| API-Q08 | Stale preview | Stale receipt rejected | TQ-05 | NOT RUN |
| API-Q09 | Idempotent command | No duplicate effect | TQ-04 | NOT RUN |
| API-Q10 | Uncertain response | No blind retry/false success | TQ-04 | NOT RUN |
| API-Q11 | Consistent read | No mixed revision | TQ-03 | NOT RUN |
| API-Q12 | Pagination | No missing/repeated row in snapshot | TQ-05 | NOT RUN |
| API-Q13 | Partial completeness | No misleading P&L | TQ-05 | NOT RUN |
| API-Q14 | Market failure | Actual recording unaffected | TQ-06 | NOT RUN |
| API-Q15 | Session race | Late response does not refill UI | TQ-05 | NOT RUN |
| API-Q16 | Reference fixture | Expected saldo/modal/allocation/KPI | TQ-05 | NOT RUN |
| NUM-Q01 | V8 exact integer | Exact operations and limits | TQ-02 | BLOCKED |
| NUM-Q02 | Canonical parser | Exact valid, ambiguous rejected | TQ-02 | BLOCKED |
| NUM-Q03 | RPC and Sheets round-trip | Integer/date/null/zero retained | TQ-02 | BLOCKED |
| NUM-Q04 | Intermediate arithmetic | Large product no lost precision | TQ-02 | BLOCKED |
| NUM-Q05 | Deterministic rounding | Half Up/residual/MWA | TQ-02 | BLOCKED |
| NUM-Q06 | Replay determinism | Identical facts/policy/order yield identical output | TQ-02 | BLOCKED |
| CON-Q01 | Atomic batch | Business/history/marker together | TQ-03 | NOT RUN |
| CON-Q02 | Invalid subrequest | No partial business commit | TQ-03 | NOT RUN |
| CON-Q03 | Concurrent writers | Stale writer rejected | TQ-03 | NOT RUN |
| CON-Q04 | Consistent readers | No mixed revision | TQ-03 | NOT RUN |
| CON-Q05 | Intent interruption | Guard persists; no unauthorized send | TQ-04 | NOT RUN |
| CON-Q06 | Guard failure/restart | No bypass | TQ-04 | NOT RUN |
| CON-Q07 | Lost response | Prior result, no duplicate | TQ-04 | NOT RUN |
| CON-Q08 | Timeout | No blind retry or unjustified outcome | TQ-04 | NOT RUN |
| CON-Q09 | Delayed write | No newer revision overwrite | TQ-04 | NOT RUN |
| CON-Q10 | Transport retry | No hidden duplicate effect | TQ-04 | NOT RUN |
| CON-Q11 | Session revoke race | No new admitted write after revoke | TQ-04 | NOT RUN |
| CON-Q12 | Isolated restore | Old request cannot damage replacement | TQ-04 | NOT RUN |
| CON-Q13 | Resource exhaustion | Reject/recover without partial ledger | TQ-04 | NOT RUN |
| CON-Q14 | Cache write failure | No duplicate or damaged ledger | TQ-04 | NOT RUN |

## Source acceptance coverage

| Register | IDs | Count | Status / authority |
|---|---|---:|---|
| BASE | AC-01–58 | 58 | NOT RUN; [BASE](../baseline/CATAT-BASE-001.md) |
| UX | UXV-01–60 | 60 | NOT RUN; [UX-SPEC](../specifications/CATAT-UX-SPEC-001.md) |
| DB-01 | DB01-AC-01–14 | 14 | NOT RUN; DB-SPEC §10 |
| DB-02 | DB02-AC-01–15 | 15 | NOT RUN; DB-SPEC §10 |
| DB-03 | DB03-AC-01–40 | 40 | NOT RUN; DB-SPEC §10 |
| DB-04 | DB04-AC-01–38 | 38 | NOT RUN; DB-SPEC §10 |
| DB-05 | DB05-AC-01–42 | 42 | NOT RUN; DB-SPEC §10 |
| DB-06 | DB06-AC-01–30 | 30 | NOT RUN; DB-SPEC §10 |
| DB-07 | DB07-AC-01–26 | 26 | NOT RUN; DB-SPEC §10 |

DB acceptance total 205. Preserve exact source scenarios, expected results, and crosswalks in [DB-SPEC](../specifications/CATAT-DB-SPEC-001.md) and [API-SPEC](../specifications/CATAT-API-SPEC-001.md). No replacement or deletion of IDs. Counts overlap.

## Packet summary — Q IDs closed
- TQ-01: 0/16 closed.
- TQ-02: 0/8 closed.
- TQ-03: 0/7 closed.
- TQ-04: 0/14 closed.
- TQ-05: 0/12 closed.
- TQ-06: 0/2 closed.

## Gate status
| Gate | Status | Required proof |
|---|---|---|
| GATE-AUTH | OPEN | Owner admission, denial, revocation, isolation |
| GATE-NUMERIC | OPEN | Exact runtime/round-trip/rounding |
| GATE-CONSISTENCY | OPEN | Atomicity, idempotency, concurrency, late-copy exclusion and recovery |
| GATE-MIGRATION | OPEN | Source inventory, selective reconciliation/clean-start decision, restore |
| GATE-VALUATION | OPEN | Mapping, quote units, source dates, fallback |
| GATE-ZAKAT | OPEN | Domain/haul/eligibility/method |
| GATE-UAT | OPEN | Functional acceptance, usability, performance |

For each authorized execution record Q/AC ID, expected, actual, fixture/version/hash, commit SHA, environment alias and deployment/runtime version, timestamp, sanitized evidence, result and limitations. Distinguish local/mock/live. Do not mark PASS from a document review. Review before dependent work; no real data or secrets. TQ handoff is a proposal awaiting explicit execution authorization.

## Evidence overlay — 2026-12-15

Original mapping and expected evidence unchanged. All 24 TQ-01/02 Q IDs remain BLOCKED for closure, live NOT RUN; remaining 35 NOT RUN; 0 PASS, 0 FAIL at Q closure level. Packet counts are Q IDs closed, not count of local test cases. All 323 source acceptance entries remain NOT RUN for closure (overlapping coverage). The original report provides per-Q expected/actual and missing live proof, reproduced after syntax-only patch by original full test runner.

- Original Node 24.22.3: 22/22 PASS (17 local, 5 simulation), [per-Q report](../../qualification/catat-tq-001a/evidence/REPORT.md).
- Patched Node 22.16.0: 22/22 PASS (17 local, 5 simulation), [raw TAP](../../qualification/catat-tq-001a/evidence/parser-regression-2026-12-15.tap.txt), [hashes and limitations](../../qualification/catat-tq-001a/evidence/SYNC-REPORT.md).
- TQ-01 scratch marker and file permission metadata verified through connector; GAS trusted caller, ACL denial, actual session/native RPC and private helper evidence pending. TQ-02 constructor/ops, RPC and literal Sheets round-trip pending. No simulation counts as hosted PASS. No AC or gate closed.

## Evidence overlay — hosted editor, 2026-12-15 WITA

Supersedes only the earlier statement that GAS runtime was NOT RUN. Original rows retain their closure status.

| Q IDs | Actual live-editor evidence | Closure |
|---|---|---|
| AQ-01, AUTH-Q01 | Trusted editor caller passed owner guard and `getSessionContext=OK`. | BLOCKED; Native RPC owner and negative matrix pending. |
| AQ-10, AUTH-Q13 | GAS Advanced Sheets marker read returned `AUTHORIZATION_OR_ACCESS_DENIED`; comparator not available for an authorized effective-permission test. | BLOCKED. |
| NUM-Q01, NUM-Q02, NUM-Q04, NUM-Q05, NUM-Q06 | Exact arithmetic, parser, rounding and deterministic-replay fixture vectors ran on GAS V8. | Individual vectors matched; Q closure remains BLOCKED pending Technical Review and residual source coverage where applicable. |
| AQ-06, API-Q03, NUM-Q03 | JSON and WITA editor vectors matched. | BLOCKED; actual browser/RPC/Sheets serialization NOT RUN. |
| Other TQ-01 IDs | Native RPC, lifecycle, isolation through webapp, and provider-specific helper denial NOT RUN. | BLOCKED. |

Stage B deployment not run. No additional OAuth, resource, or Sheets write. Both properties remained false and the temporary diagnostic was removed. 0/59 closed, 24 BLOCKED, 35 NOT RUN, all seven gates OPEN. [Laporan Hosted Read-Only & Native RPC](../../qualification/catat-tq-001a/evidence/HOSTED-READ-ONLY-REPORT.md)
