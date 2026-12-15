# Risk and evidence register

All unresolved at gate level; local/simulation qualification and regression executed, hosted NOT RUN. Source severity and IDs retained. References: [BASE](../baseline/CATAT-BASE-001.md), [DB-SPEC](../specifications/CATAT-DB-SPEC-001.md) §12, [API-SPEC](../specifications/CATAT-API-SPEC-001.md) §§5–10. These indexes do not replace full F01–14, FIND, UX-F, DBF and DB-AUD histories.

| ID | Severity | Risk | Required evidence / mitigation |
|---|---|---|---|
| R01 | Critical | Unauthorized private access | TQ-01, trusted caller, negative tests, revocation |
| R02 | Critical | Partial/duplicate write | TQ-03/04, atomic marker/history/revision, safe retry |
| R03 | High | Market source outage/change | TQ-06, mapping and fallback |
| R04 | High | Incompatible buyback | TQ-06 unit/source/date qualification |
| R05 | High | Ambiguous migration amount | Inventory, quarantine, reconcile, backup |
| R06 | High | Correction breaks history/allocation | TQ-05 dependency replay |
| R07 | High | Rounding/precision | TQ-02 exact arithmetic/round-trip |
| R08 | High | Incorrect zakat conclusion | Domain validation; conditional only |
| R09 | Medium | Feature bloat | Scope/UX control |
| R10 | Medium | Performance degradation | Realistic benchmark |
| DB-AUD-01 | High | Actual LocalStorage inventory missing | Owner-approved inventory |
| DB-AUD-02 | High | Legacy amount/product identity ambiguity | Provenance/reconcile/quarantine |
| DB-AUD-03 | High | Opening/history overlap | Coverage and dedupe |
| DB-AUD-04 | High | Missing historic allocation evidence | Explicit vs reconstructed provenance |
| DB-AUD-05 | Critical | Stale request after restore | Distinct physical replacement and old writer exclusion |
| DB-AUD-06 | Critical | UNCERTAIN regresses COMMITTED | No unsafe status write; evidence-based state |
| DB-AUD-07 | Critical | Atomicity insufficient for timeout recovery | Durable barrier, fault injection, restore |
| DB-AUD-08 | High | Canonical round-trip unproved | TQ-02 |
| DB-AUD-09 | High | Policy/mapping reinterpretation | Versioned policies and requalification |
| DB-AUD-10 | Medium | JSON capacity unproved | Limits and payload benchmark |
| API-AUD-01 | Critical | Late duplicate after verified effect | TQ-04 storage-side exclusion or proof; metadata fence candidate only, cover intent/guard/cache/cleanup/commit, retention/capacity; no release on marker alone |

| Gap | Status / required work |
|---|---|
| GAP-01 | Auth/design selected; identity, session, hosting/isolation evidence pending |
| GAP-02 | Consistency design conditional; guard/late-copy/backup/restore proof critical |
| GAP-03 | Valuation policy decided; mapping/unit/date/license/fallback unqualified |
| GAP-04 | Exact arithmetic designed; runtime/round-trip/limits/order unproved |
| GAP-05 | Migration strategy selected; actual inventory, classification and cutover unproved |
| GAP-06 | Zakat methodology/eligibility/haul/price authority open |
| GAP-07 | UX detail, correction/order, accounts and responsive testing pending |
| GAP-08 | Mixed unknown policy selected; test evidence pending |
| GAP-09 | Performance/usability/quotas pending |

Additional operational limitations: Codex repo access reported verified in preflight; GAS access not tested; no separately recovered UXP standalone; domain deferred. The 404 connection issue was resolved for ChatGPT; do not equate it to runtime access. Critical failures block dependent work. All gates remain OPEN; no auto-close or timeout-based barrier release.

## Review findings — 2026-12-15 WITA

| ID | Severity / status | Required action |
|---|---|---|
| API-AUD-02 | OPEN | Verify effective provider isolation; separate IDs insufficient |
| API-AUD-03 | OPEN | Revoke lost response/late session write; fail closed, TQ-04/05 |
| API-AUD-04 | OPEN | Raw RPC errors, receipt/cursor and resource defaults need proof |
| TQR-01 | High OPEN | Broad Sheets OAuth scope; isolated principal and ACL denial evidence |
| TQR-02 | High OPEN | Busy UI suppresses logout during RPC; race and late response not covered |
| TQR-03 | OPEN | Physical/reallocation and full ledger replay not covered by narrow digital fixture |
| TQR-04 | OPEN | Decimal/rational price coverage incomplete |
| TQR-05 | OPEN | Live Sheets/Lock/Properties behavior unproved |
| TQR-06 | High LOCAL FIX VERIFIED | 47 BigInt literal replacements, independent 22/22 regression; live GAS parser/runtime remains OPEN |
| TQR-07 | OPEN | Private helper failure could be bad args/transport, not proof of native RPC access denial |

Scratch connector metadata and A1 match do not close GAP-01/02/04 or AUTH-Q13. No actual data inventory or release proof. Keep all seven gates OPEN. Source reference verification claim and pending guard key/session-tab clarifications recorded in [sync report](../../qualification/catat-tq-001a/evidence/SYNC-REPORT.md); no schema or design change.

## Hosted read-only checkpoint — 2026-12-15 WITA

| Risk | Actual evidence and remaining condition |
|---|---|
| R01 / API-AUD-02 / TQR-01 | Editor active caller passed owner guard. Scratch binding confirmed via project properties and connector; the Advanced Sheets GAS marker read returned `AUTHORIZATION_OR_ACCESS_DENIED`. Ack for broader OAuth not requested. Effective ACL denial on an approved synthetic comparator and native owner/negative admission remain OPEN. |
| R07 / DB-AUD-08 / TQR-06 | 16/16 patched fixture vectors matched on actual GAS V8; parser/compiler and numeric execution demonstrated for this fixture. Native RPC and Sheets end-to-end type retention remain OPEN. |
| TQR-05 / TQR-07 | No live Advanced Sheets success, session scenario, or specific native helper denial was demonstrated. The failed service read is evidence of the remaining blocker. |
| Stage B | Deployment and Native RPC NOT RUN; both flags stayed false; temporary diagnostic removed and 5/5 baseline files verified. |

Prior review dispositions remain as historical evidence. All seven gates remain OPEN. [Laporan Hosted Read-Only & Native RPC](../../qualification/catat-tq-001a/evidence/HOSTED-READ-ONLY-REPORT.md)

## Boundary checkpoint — 2026-12-15 WITA

**TQR-01 / API-AUD-02 tetap OPEN.** Principal existing terbukti memiliki akses owner ke satu Spreadsheet dari kategori operasional berdasarkan metadata. Scope Spreadsheet baseline akan mencakup file yang dapat diakses principal. Tidak ada grant tambahan, perubahan ACL, atau deployment. Pembanding efektif yang sintetis dan diotorisasi belum tersedia. [Principal Boundary Report](../../qualification/catat-tq-001a/evidence/PRINCIPAL-BOUNDARY-REPORT.md)
