# Qualification and acceptance register

2026-12-13 WITA. Exact 59 original Q rows copied from API-SPEC §10.6; primary mapping only, overlapping acceptance cases remain authoritative. All NOT RUN, no evidence yet.

| ID | Qualification | Expected evidence | Primary packet | Status |
|---|---|---|---|---|
| AQ-01 | Owner-only admission | Owner allowed; other account/anonymous denied | TQ-01 | NOT RUN |
| AQ-02 | Native RPC | HP/PC request-response | TQ-01 | NOT RUN |
| AQ-03 | HTML Service compatibility | R06-R03 key functions adaptable | TQ-05 | NOT RUN |
| AQ-04 | Session lifecycle | Safe session and logout | TQ-01 | NOT RUN |
| AQ-05 | Public market access | Public data without ledger disruption | TQ-06 | NOT RUN |
| AQ-06 | Exact serialization | Canonical integers/null/dates preserved | TQ-02 | NOT RUN |
| AQ-07 | Atomic persistence | Facts + metadata committed together | TQ-03 | NOT RUN |
| AQ-08 | Concurrency | No oversell/lost update | TQ-03 | NOT RUN |
| AQ-09 | Uncertain commit | Timeout/retry/late write/recovery controlled | TQ-04 | NOT RUN |
| AQ-10 | Environment isolation | Test cannot modify production | TQ-01 | NOT RUN |
| AUTH-Q01 | Owner identity | Correct owner allowed | TQ-01 | NOT RUN |
| AUTH-Q02 | Anonymous | Denied | TQ-01 | NOT RUN |
| AUTH-Q03 | Other Google account | Denied | TQ-01 | NOT RUN |
| AUTH-Q04 | Missing caller identity | Denied | TQ-01 | NOT RUN |
| AUTH-Q05 | Private RPC without session | Denied | TQ-01 | NOT RUN |
| AUTH-Q06 | Forged/expired token | Denied | TQ-01 | NOT RUN |
| AUTH-Q07 | Token after logout | Denied server-side | TQ-01 | NOT RUN |
| AUTH-Q08 | Logout one device | Other device still valid | TQ-01 | NOT RUN |
| AUTH-Q09 | Direct persistence call | No direct access | TQ-01 | NOT RUN |
| AUTH-Q10 | Logout during commit | No duplicate/lost fact | TQ-04 | NOT RUN |
| AUTH-Q11 | Late private response | No refill after logout | TQ-05 | NOT RUN |
| AUTH-Q12 | Frontend/storage/log inspection | No unauthorized secret/token | TQ-01 | NOT RUN |
| AUTH-Q13 | Dev accesses production | Denied by tested boundary | TQ-01 | NOT RUN |
| API-Q01 | Protected RPC dispatch | Unknown operations/internal calls denied | TQ-01 | NOT RUN |
| API-Q02 | Request validation | Invalid fields/types/enums rejected | TQ-05 | NOT RUN |
| API-Q03 | Exact serialization | Weight/amount/null/date round-trip | TQ-02 | NOT RUN |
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
| NUM-Q01 | V8 exact integer | Exact operations and limits | TQ-02 | NOT RUN |
| NUM-Q02 | Canonical parser | Exact valid, ambiguous rejected | TQ-02 | NOT RUN |
| NUM-Q03 | RPC and Sheets round-trip | Integer/date/null/zero retained | TQ-02 | NOT RUN |
| NUM-Q04 | Intermediate arithmetic | Large product no lost precision | TQ-02 | NOT RUN |
| NUM-Q05 | Deterministic rounding | Half Up/residual/MWA | TQ-02 | NOT RUN |
| NUM-Q06 | Replay determinism | Identical facts/policy/order yield identical output | TQ-02 | NOT RUN |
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

## Packet summary
- TQ-01: 0/16 executed.
- TQ-02: 0/8 executed.
- TQ-03: 0/7 executed.
- TQ-04: 0/14 executed.
- TQ-05: 0/12 executed.
- TQ-06: 0/2 executed.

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
