# Risk and evidence register

All unresolved; no qualification executed. Source severity and IDs retained. References: [BASE](../baseline/CATAT-BASE-001.md), [DB-SPEC](../specifications/CATAT-DB-SPEC-001.md) §12, [API-SPEC](../specifications/CATAT-API-SPEC-001.md) §§5–10. These indexes do not replace full F01–14, FIND, UX-F, DBF and DB-AUD histories.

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

Additional operational limitations: Codex access not tested; no separately recovered UXP standalone; domain deferred. The 404 connection issue was resolved for ChatGPT; do not equate it to runtime access. Critical failures block dependent work. All gates remain OPEN; no auto-close or timeout-based barrier release.
