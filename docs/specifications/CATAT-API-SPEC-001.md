# CATAT-API-SPEC-001 — Consolidated API Specification & Technical Qualification Plan

| Document control | Value |
|---|---|
| Version | 1.0.0 |
| Date | 2026-12-13 (WITA) |
| Work package | CATAT-API-001 / API-05 |
| Product | CatatEmasku.id |
| Status | DESIGN FINALIZED WITH CONDITIONS — technical qualification NOT RUN |
| Owner decision | API-01 C; five-stage agenda; delegated technical authority |
| Implementation readiness | NOT READY; isolated qualification ready for authorization |
| Repository | `uptplb3/catatemas` — access not reverified; previous 404 |

## 0. Mandate, sources and governance

This is the consolidated design contract for a single-owner personal gold portfolio, not a deployment authorization or proof of runtime behavior. Use with CATAT-BASE-001, CATAT-UX-SPEC-001 and CATAT-DB-SPEC-001 v1.0.0. Those documents remain normative within their domains. Do not copy or silently replace their 219 DB requirements, 205 DB acceptance criteria, 58 BASE AC or 60 UXV criteria. R06-R03 is the frontend adaptation baseline, not the authority for business correctness. No new sheet, migration, deployment, code implementation, repository mutation or access to genuine holdings is authorized here.

Precedence: latest explicit Product Owner decisions > BASE business rules/scope/invariants > approved UX contract and revisions > DB-SPEC data/integrity contract > API-SPEC technical contract > prototype evidence. A technical conflict must be identified and reconciled without changing higher-level requirements. Preserve historical decisions; `TECHNICALLY DECIDED` is not a runtime PASS. No security gate is relaxed under technical delegation.

Technical decisions are delegated to the architect; routine interfaces, algorithms, module names, defaults and testing choices do not require individual owner approval. Escalate changes of business rules, material UX/scope, mandatory custom domain, platform replacement, cost, material security/availability trade-off, real-data migration, production release and destructive/irreversible changes. Execution authorization remains separate from technical design authority. Stop an unsafe operation even if approval is pending.

### 0.1 Source register

| Source | Evidence reviewed / role |
|---|---|
| CATAT-BASE-001.md v1.0.0 | Exact file; §§1–7, 9–12: scope, UXP, BR, INV, NFR, gaps and AC |
| CATAT-UXP-001 | Eight principles consolidated in BASE §2 and UX-SPEC §1; standalone original not separately available |
| CATAT-UX-SPEC-001.md v1.0.0 | Exact file; §§3–10, 11–14, especially §6.4 recovery and §5.5 conditional input |
| CATAT-DB-SPEC-001.md v1.0.0 | Exact file; §§3–9, 10–12: entities, full schema, persistence, migration, traceability |
| CatatEmasku_UX_Prototype_R06_R03.html | Exact file hash; relevant source functions `engine`, `saveTx`, `renderHistoryRows`, `openMove`, `openRef` inspected; no runtime test |
| CatatEmasku_MomenEmas_R06.html | Legacy reference; not actual browser data |
| API-01–04 in current conversation | Architecture approval, delegation, technical decisions, operation and qualification registers; semantic consolidation, not verbatim transcript |
| Google official docs | Capability/limitation check, not evidence of our deployment; references §12 |

Hashes are recomputed below in the document audit appendix. Prior repository metadata attempt returned 404; no inference about its contents, privacy or existence beyond the owner's statement. No new GitHub operation performed during API-05; access verification is an execution preflight, not a reason to repeat design. LocalStorage actual contents unavailable.

### 0.2 Decision history

| Stage | Decision | Disposition |
|---|---|---|
| API-01 | C — Owner-Only Apps Script Web Application with Native RPC; lean 5-stage agenda | OWNER CONFIRMED; hosting native candidate, custom domain deferred |
| API-02 | Google-managed owner identity with server-enforced application session | TECHNICALLY DECIDED; runtime admission/revocation pending |
| API-03 | Use-Case-Oriented API with Shared Domain Engine | TECHNICALLY DECIDED; contract/runtime pending |
| API-04 | Exact Arithmetic, Serialized Persistence & Evidence-Based Recovery | TECHNICALLY DECIDED; critical recovery proof pending |
| API-05 | Consolidated contracts and evidence-first qualification | TECHNICALLY DECIDED; document audit only |

## 1. Architecture and boundaries

One private owner-only Apps Script HTML Service application, native `google.script.run` adapter, protected API dispatcher, application services, pure domain engine, persistence and market adapters. Modular monolith, not separate deployments per service. Target one private Spreadsheet per runtime environment, 13 sheets/149 columns; no change to DB-SPEC schema or 12 BR/15 INV. Development/qualification and production use physically distinct script projects and files, separate configuration and credentials/access where supported; a production ID must not be reachable through request payload or dev configuration. Native Google URL is an acceptable candidate for qualification only, not a final decision on CatatEmasku.id hosting. No gateway or public REST endpoint by default; fallback requires evidence and escalation if material.

Flow: HTML shell (no embedded private ledger) → authentication/session → typed RPC envelope → allowlisted dispatcher → domain/application services → commit coordinator / query coordinator → Sheets adapter. Market fetching is separate from ledger critical section. Client consumes projections, not authoritative FIFO/MWA. Domain code must be independent of DOM, RPC, Sheets rows and network. Native RPC asynchronous/out-of-order responses require generation/request/revision-aware state handling.

Service responsibilities: Auth Service (owner admission/session), Portfolio Query (Dashboard/Emas Saya/Histori/Zakat context), Transaction (opening/buy/sell/correct/delete/restore), Asset Registry (product/provider/account), Goal (goal lifecycle and reallocation), Valuation (reference resolver/cache), Command Coordinator (preview/replay/validation), Operation Service (commit identity/recovery). Infrastructure: Exact Arithmetic Core, Persistence Adapter, Commit/Recovery Coordinator, Market Adapter, configuration. These are logical responsibilities, not a mandatory file count.

Repository target (proposal, not observed tree): docs/ for baselines/specs/evidence, src/frontend/ and src/backend/, tests/, config/ with safe templates, README and AGENTS. Single repository; no private exports, ledger, token, secret or actual backups committed. Keep source Git SHA, application release, API contract version, schema version and calculation policy version distinct. Initial schema remains 1.0.0; propose API contract 1.0.0 and calculation policy 1.0.0 for qualification, record explicitly on initialization; not an existing deployed value. Do not automate production deployment at this stage.

Public market data: six approved source series (`logammulia`, `pegadaian`, `galeri24`, `emasku`/HRTA, `ubslifestyle`, `lotusarchi`) from hafidznrg/gold-price-tracker JSON/CSV. Info Harga, Katalog, Kalkulator may use public data directly subject to compatibility. Private valuation uses a qualified resolver. Do not revive failed legacy endpoints, expose ledger to a public provider, or block actual transaction recording when market data unavailable. Dataset license, schema, mapping, unit, side and dates still unqualified.

## 2. Authentication, authorization and session

| Control | Contract |
|---|---|
| Web app | `MYSELF`; candidate `USER_DEPLOYING`, fallback `USER_ACCESSING` only within owner-only architecture and after negative tests |
| Owner identity | Server configuration, trusted caller context; fail closed if absent/mismatch; effective execution user alone is not caller evidence |
| Admission | AuthN/AuthZ on every private read, preview, command, status query and session opening |
| Session | Opaque random bearer token, qualified entropy; server stores digest and metadata, not raw token |
| Storage | Script Properties candidate, bounded independent sessions; no sessions sheet; trusted editors only |
| Expiry | Initial absolute 12 h, idle 30 min; server time, no sliding absolute expiry |
| Browser | Token and ledger in memory; no private payload/token in persistent browser storage; limited opaque Operation ID reference only |
| Logout | Server-side revoke session for current device, clear UI immediately; discard late responses; if revoke not confirmed report uncertainty, do not claim server logout |
| Multi-device | Sessions independent; administrative revocation all sessions only as recovery procedure, no extra UI module |
| Reentry | Explicit open session after Google owner verification; does not imply Google account logout or reauthentication; shared device needs Google sign-out/protected profile |

`getSessionContext` / `openSession` require trusted Google admission. `closeSession` revokes only matching owner/session, idempotent when already revoked; never returns other sessions or private data. No fallback to effective user, demo auth or public access. Properties reads/writes must be qualified for revocation and session races; cache is never revocation authority. Token issuance must use demonstrated cryptographic randomness, not UUID documentation as proof of entropy. Session cleanup cannot erase unresolved coordination state. Scope minimization, no OAuth token forwarded to HTML, no arbitrary backend function invocation, allowlisted input, literal rendering and no raw external HTML/scripts. Secrets in trusted server configuration only. Restrict editors; lock alone cannot restrict out-of-band edits. Explicitly verify effective dev/prod access isolation (separate files alone is not proof if same account has both rights). If separate credential principals are needed, qualify with owner and minimize permissions; do not misrepresent configuration allowlist as provider-level denial.

Commit admission point: inside common lock, recheck caller/session/revision after candidate/intent preparation, before submission. Logout before admission prevents submission; authorized admitted operation may finish even after logout. Revocation uses same coordination lock and does not need to resolve uncertain business writes before revoking when lock is available. Late responses discarded; reentry reconciles operations. Do not reauthorize a business write merely from stored intent. Guard/intent created before denied admission must be resolved safely without falsely committing.

## 3. API envelope and types

Five public entry points by design: `doGet`, `getSessionContext`, `openSession`, `closeSession`, `dispatch`. Session logical operations map to first-party dedicated entry points, not dispatcher bypass. Private helper functions not exposed (Apps Script underscore convention plus explicit authorization); no doPost mutation, generic sheet CRUD or dynamic function lookup.

| Request field | Type / condition |
|---|---|
| api_version | supported string, initial 1.0.0 candidate |
| request_id | UUID per invocation |
| operation | allowlisted operation |
| session_token | required except owner-authenticated context/open; close may be retried for same session |
| database_instance_id | required once active instance known; bootstrap returns it without private ledger |
| payload | strict object according to operation; reject extra/invalid fields |
| expected_revision | canonical integer string for business preview/commit |
| operation_id | stable UUID for commit intent; not request ID |

Response: `api_version`, `request_id`, `status`, `data` (object/null), `error` (object/null), `meta` (instance, ledger revision, policy version, generated_at, valuation context when applicable). Do not expose server target file IDs, token digests or raw internal plans. Status: `OK`, `PREVIEW_READY`, `ACTION_REQUIRED`, `COMMITTED`, `REJECTED`, `FAILED_CONFIRMED`, `PENDING`, `UNCERTAIN`. Transport failure callback is not definitive business failure. Status and data/error shapes must be consistent; e.g. `COMMITTED` contains prior/current operation result, not an assertion that current UI revision still matches it. `PENDING` and `UNCERTAIN` never imply success or failure.

Encoding: integers (pcs, micrograms, IDR, version/revision) canonical decimal strings, exact decimal price strings, ratios numerator/denominator strings, `null` unknown and optional references, `"0"` known zero, ISO date WITA calendar, UTC ISO technical timestamps. No native Date/BigInt in RPC, NaN, Infinity, exponent or silent locale coercion. Bounded ordinary integer only for nonfinancial counts e.g. page size. Field validation and normalization server-side. No client-set actor, authorization, physical file/row, cost or saldo. Canonical request schema version included in fingerprint contract to avoid changing interpretation across releases.

### 3.1 Operation register (26 entries: 3 session + 7 query + 11 business commands + 5 processing)

The register below contains 26 logical entries; the 11 business commands are payload kinds under command.commit, not additional public RPC entry points. The session endpoints are separate. All private operations require owner + valid session except session.context/open as above.

| Operation | Required context / payload | Result or effect |
|---|---|---|
| session.context | trusted owner context | admission state, instance if available |
| session.open | explicit owner-authorized reentry | token once, expiry, instance |
| session.close | matching token/session | revocation result, not Google logout |
| portfolio.get | snapshot context | four KPIs, weight, composition, goal summary |
| holdings.get | optional product/account detail selector | holdings, lots/goal distribution, compatible reference candidates |
| transactions.list | filters, page size, cursor | ordered summaries and continuation |
| transactions.get | transaction ID | facts, allocation detail, version, status |
| entry.context | optional context of entry form | products/providers/accounts/goals, WITA date, revision |
| sale.eligible | product/account, effective date/order, optional edit transaction ID | eligible quantities, lots, goals and context |
| zakat.context | snapshot context | weight/date evidence, eligibility limitations, no write |
| transaction.create | type, date, asset, provider, quantity, actual nominal and conditional fields | opening/buy/sell commit |
| transaction.correct | target ID/version, intended field changes | validated correction; material preview if required |
| transaction.delete | target ID/version, confirmation receipt | soft delete if dependencies valid |
| transaction.restore | target ID/version, confirmation receipt | restore only if valid; retain original set where valid |
| goal.save | goal ID/version if existing, name, optional target weight/date | create/update |
| goal.changeStatus | goal ID/version, requested status | lifecycle/dependency validation |
| goal.reallocate | product/account, from/to goal, quantity, eligible lot selection if applicable | immutable details and header, no cost/weight change |
| goal.correctReallocation | reallocation ID/version, correction or permitted cancel/restore | validate history and detail set |
| account.save | product/platform identity, account name, ID/version if existing | independent product-scoped account |
| account.changeStatus | account ID/version, requested status | archive/reactivate if valid |
| valuation.setReference | owner type/id, mode, mapping identity/version, manual price/unit/date/role/scope | controlled policy update |
| command.preview | command kind and canonical payload, expected context | candidate impact, action required or reject; no mutation |
| command.commit | command kind, payload, operation ID, expected context, receipt when required | verified committed/rejected/pending/uncertain |
| operation.getStatus | operation ID, active instance | owner-safe outcome or unknown, not raw plan |
| operation.listPending | active instance, bounded query | unresolved intent refs and limited recent outcomes if needed |
| valuation.refresh | qualified reference scope | validated last-price cache/projection; no business revision change |

Explicitly exclude new master CRUD screens, user/role administration, direct balance adjustment, transfer, multi-item, gold conversion, generic rollback and zakat payment. Manual product/provider/account creation belongs in the same atomic transaction command when necessary. Query `holdings.get` returns current holdings; `sale.eligible` uses historical effective position and edit candidate excluding replaced event appropriately; later dependencies must be validated for final correction. Stable order shared across transaction/reallocation; date/order correction only as allowed by UX and DB. Filter and status parameters do not give access to arbitrary sheets.

### 3.2 Transaction and command semantics

Transaction fields per DB-SPEC §4.1/S05: type OPENING_BALANCE/BUY/SELL, effective_date, product identity, digital account if digital, physical provider optional only opening; digital provider derived; physical integer pcs OR digital integer µg, actual amount integer IDR (opening nullable/nonnegative, buy/sell positive), opening original date optional and no later than effective, optional initial goal only acquisition, note optional. SELL requires existing compatible ownership and persisted resolved allocation; explicit source/goal honored; unallocated for unspecified remainder; only request choice where ambiguity remains; FIFO eligible physical and MWA account digital. Jual Semua uses correct effective position. Never silently replace historical valid allocation on backdate; explicit correction validated with replay. No cost/profit sent as facts. Same-lot goal splits aggregated before cost rounding. Goal reassignment never changes cost/ownership. Archived state retained and dependencies resolved explicitly.

`command.preview`: snapshot candidate replay and impact before/after, affected dependencies and conditional choices. Ordinary valid transaction or nonmaterial note correction can commit directly; server determines classification, not client. Material correction/deletion/restore uses one confirmation, including restore confirmation per UX §6.3. Invalid no confirmation bypass. Signed preview receipt HMAC-SHA256 candidate, binds owner/session/instance/revision/record version/canonical command/resolved allocation/material impact/calculation policy version and expiry (10 min initial). If market value is part of confirmed impact bind relevant observation context, otherwise market refresh does not invalidate ledger-only preview. Validate again under lock; require renewed confirmation on material change or stale receipt; receipt alone never authorizes write. No new persistent preview sheet. Signed cursor or opaque server-validated cursor likewise binds instance/revision/filter/order; reject tampering or mismatch. Qualification covers entropy/secret/serialization; if unsupported use bounded server-side preview state with same binding semantics.

### 3.3 Query results, completeness and valuation

`portfolio.get`: total_weight_ug, estimated_value, active_cost, unrealized_pnl, realized_pnl, composition, goal_summary, valuation_context, snapshot meta. Financial metrics each have value, COMPLETE/PARTIAL/UNKNOWN/EMPTY and coverage as applicable; invalid ledger is an error. Physical matched set per active lot with compatible value; digital per whole account cost pool. Unknown opening cost not zero; unknown digital pool not partial known total; full depletion resets active cost only, historical unknown profit persists. Mixed known/unknown cost in one sale: whole sale profit unknown, known cost deducted, known other sale profit labeled partial; no fabricated proceeds split. No percentage on partial P&L. When all sold active metrics zero and realized preserved. Preview and uncommitted never enter authoritative metrics.

Valuation reference per physical product/digital account, max one active policy. AUTO resolver exact product buyback → qualified compatible per-gram rate → last valid price of same selected reference → manual fallback → unknown; no silent switching. MANUAL_PRIMARY overrides auto. Stale warning >7 days, not automatic expiry; retain original observation date and version. Market refresh does not increment ledger revision; quote context distinguishes valuations with same revision. Never overwrite newer quote with older retrieval; equal-date conflict needs deterministic qualified policy. No price injection into actual transaction amount. Qualified adapter tests and license/source availability pending. Zakat shares base ownership and actual acquisition evidence (fallback FIFO date not haul evidence); separate estimator with conditional status until eligibility, haul, price/method verified. No zakat payment record.

History pagination default 30, max 100, effective date/order descending, stable ID tie-break, cursor bound to instance/revision/filter. Filter by type/status/period/search. If revision changes restart with retained filter. Batch read may still read full ledger; benchmark rather than assume paging reduces Sheets load. Client discards old session/instance responses, older revision and stale request/valuation context; keep related views from coherent snapshots. Frontend returns to original entry context on confirmed commit only.

### 3.4 Error and retry contract

| Code | Result / response |
|---|---|
| AUTH_REQUIRED / FORBIDDEN / SESSION_EXPIRED | fail closed, no private content; reopen session as appropriate |
| INVALID_REQUEST / UNSUPPORTED_API_VERSION | input or compatibility feedback, no write |
| INVALID_REFERENCE / INSUFFICIENT_BALANCE | field or effective-quantity correction |
| ALLOCATION_CONFLICT / ALLOCATION_REQUIRED | reject or ACTION_REQUIRED with eligible choices |
| DEPENDENCY_CONFLICT | related affected record refs, no cascade |
| REVISION_CONFLICT / STALE_DATABASE_INSTANCE | reload and revalidate, preserve safe draft, no automatic old replay |
| PREVIEW_REQUIRED / PREVIEW_INVALIDATED | show new valid candidate and confirmation |
| IDEMPOTENCY_CONFLICT | same ID different normalized intent, reject |
| OPERATION_PENDING / COMMIT_UNCERTAIN | status reconciliation, no fresh mutation retry |
| STORAGE_FAILURE_CONFIRMED | safe retry only if nonapplication proven and context valid |
| INTEGRITY_FAILURE / RESOURCE_LIMIT | stop unsafe operations, actionable limited feedback |
| RESOURCE_BUSY | added technical code for bounded lock acquisition; query may retry; commit only same intent through status/admission check |

No secret/stack/raw plan in response or logs. `ACTION_REQUIRED` is not a committed operation. Pre-admission correction/choice is not terminal business failure; if operation ID is durably bound to a payload, changed payload uses new ID only after previous intent definitively resolved. A failure callback alone or absent ID does not prove failure. Read retries may use bounded backoff; mutation retries must pass identity/status and current context. `operation.getStatus` and pending-list never independently retry a batch. Retain safe draft in memory; after reload use opaque operation reference and authenticated status query; do not promise recovery of unsent draft.

## 4. Exact arithmetic and persistence adapter

Candidate BigInt in Apps Script V8; prove it, fallback only exact integer module if needed. Numeric parser rejects ambiguous locale, exponents, fractional pcs/IDR, >6 fractional gram digits; presentation parser handles comma/dot before canonical transport. Micrograms integer, positive quantity, actual IDR integer; no Number arithmetic for authoritative finance. Initial qualification caps: input integer 15 digits, aggregate 30, intermediate 128, market price fraction 12 decimals. Bound both integer and fractional digits, rational numerator/denominator and normalization; reject overflow before mutation, never truncate. Caps provisional; no arbitrary alteration of business data. Use exact rational or normalized decimal for valuation, avoid denominator growth with rational reduction and bounds. Cost allocation Half Up for nonnegative numerator/divisor, exact quotient/remainder (increment if twice remainder >= denominator); full depletion allocates all residual. Digital MWA from remaining exact pool/µg, not displayed average. Sum same lot quantity across goal before rounding. Presentation rounding only after aggregate; preserve unknown/null and zero separately. WITA effective date not UTC date, technical timestamp separate. Calculation policy version controlled, no silent historical reinterpretation.

Persistence adapter: Sheets API v4 `spreadsheets.batchUpdate` with explicit `UpdateCellsRequest` and `userEnteredValue.stringValue`/explicit clearing of nullable cells, targeted field mask; read actual entered values and reject unexpected formulas/numeric coercion. Do not trust formatted values, row number as identity or cell formulas as ledger. Validate sheet ID/header/schema, canonical decoding, row count and identity; stable UUID, group sets/pointer and immutable details per DB. `UrlFetchApp` candidate with server-side OAuth and explicit HTTP response classification, Advanced Sheets service alternative only after qualification; one writer, no automatic mutation retry. Physical target pinned to trusted environment/instance and manifest before sending; do not resolve a mutable target again on retry. Runtime limit documented six minutes; lock wait candidate 5s, JSON field 16k chars subject to encoded size/cell tests, batch candidate <=1 MiB, guard <=2 KiB. Keep margin for preparation + mutation + verification; if insufficient do not start. Quotas and caps not throughput promises. No sharding, extra ledger or cache-based truth by default.

Read: auth then common `getScriptLock`, check guard/unresolved operations and target/schema/revision, read canonical relevant ranges coherently, validate and capture immutable snapshot, release lock; replay/projection and market fetching outside lock as appropriate. Repeat admission/context where needed before returning sensitive data; client discards late session responses. No known-consistent snapshot → blocked, not zero; no persistent duplicate ledger to improve availability. Read/verify cannot assume multi-range fetch alone is an isolated snapshot. Out-of-band editor or parallel deployment invalidates writer assumptions; prohibit/detect where feasible, stop and reconcile instead of auto-accept. Price cache writes need safe isolation, fixed ranges, monotonic observation and no delayed overwrite of business areas; qualify independently or use conservative barrier. Market fetch outside business lock; a failure of public market is not a reason to block an otherwise safe ledger commit.

## 5. Controlled commit, idempotency and recovery

### 5.1 Normal protocol

1. Authenticate owner, validate session/shape/target instance. Acquire common lock; inspect guard(s), unresolved intent and operation registry. Exact same committed Operation ID + fingerprint returns prior result **before current-revision rejection**, after identity/instance checks. If unresolved, reconcile; no new batch. New intent checks revision, record version, dependencies and candidate replay. For existing failed intent retry only if definitively not applied and cannot later apply and exact payload/context still valid.
2. Canonical request fingerprint SHA-256 candidate: canonical normalized command, API/policy version, payload, owner binding (server derived), instance, expected revision/record version and meaningful selection; exclude request ID, session token, transport timestamp, signature receipt. Deterministic field order/array order preserved where meaningful. Stable Operation ID per business intent, unique Request ID per RPC and unique Attempt ID per persistence attempt; no new attempt until previous attempt safe. Same ID different fingerprint rejects. Distinct identical real purchases may both be valid. Resolve same ID after changed ledger from prior commit without re-executing it.
3. Before any potentially ambiguous Sheets write, persist and verify small Durable Pre-Send Guard in Script Properties candidate; key unique per instance/operation/attempt, value binds target, attempt, fingerprint and phase. Read all unresolved guards, not only latest pointer; unreadable/mismatched guard registry blocks relevant writes. If guard set is uncertain, do not send Sheets write. Qualification must prove cross-execution visibility of confirmed writes, safe failure handling, no late marker affecting new attempt, and cleanup scoped to that attempt. Never expire unresolved guard. Guard is coordination metadata, not a second ledger. If guard cannot be trusted, no production release.
4. Write and verify `operations` PREPARED (request/hash, expected/target revision, `plan_json` pinned target and instance, stable IDs/versions, allocation sets, history IDs, intended row addresses, before/after fingerprints, attempt metadata). No business batch before confirmed guard + intent. Recheck session/admission, context, layout and material receipt. Operation plan cannot be blindly replayed if rows moved. For any ambiguous intent write retain barrier; absence of PREPARED is not proof of nonapplication. If a guard-only interruption is proven not to have submitted any Sheets write, resolve safely; otherwise reconcile/keep blocked. Do not overwrite an existing COMMITTED marker with PREPARED or UNCERTAIN.
5. One atomic business batch within same physical file: master records created by Manual, transaction/reallocation/reference parent, immutable details, required change_history, operations COMMITTED marker and durable result, app_settings global revision +1, with explicit row/cell ranges. No split of business unit to fit limit. Any technical grid resize needs its own qualified safe strategy (prefer preallocation in fixture), not unguarded second writer. `committed_at` in batch is prepared technical value, proof of commit is actual evidence. Return success only on verified matching manifest/outcome. Guard resolution after verified terminal effect and stale-copy safety, not merely lock release. Cache failure never repeats business commit.
6. Release lock, return structured status. Read results from committed state. If response lost or verification fails, retain durable barrier and status inquiry path. A terminal committed result can be acknowledged without allowing further writes if late-copy safety remains unproven (separate effect and readiness classification).

### 5.2 Outcome classification and invariants

| State / evidence | Action |
|---|---|
| REJECTED before business send | No business revision; reconcile any preparatory writes before removing guard |
| PREPARED | Intent exists; after restart cannot assume batch never sent |
| COMMITTED with matching marker, manifest, revision | Business effect verified; terminal result, no duplicate mutation; guard release requires proof that no outstanding old write can affect newer state |
| FAILED_CONFIRMED | Evidence all relevant mutation attempts not applied and cannot apply later; only then retry exact intent under same checks |
| UNCERTAIN | Outcome/effect or pending copy unresolved; fail closed for writes; status may be computed from evidence rather than overwrite cell |
| INTEGRITY_FAILURE | Contradictory revision, guard or manifest; freeze, inspect and reconcile |

All stages that write (intent, terminal markers, business, cache) must have a safe failure classification. `UNCERTAIN` never regresses proven COMMITTED. No blanket 4xx/5xx conclusion; 180s timeout or six-minute runtime end is not cancellation proof. Missing marker, absent operation ID, lock released, repeated read of same revision and elapsed time are not evidence of no future application. Read-after-write and status consistency must be demonstrated; avoid stale evidence. Hidden transport resend of PREPARED can regress marker and resend of business batch can overwrite later revision, even if cells/IDs stable. A successful effect is not enough if duplicate in-flight copy may still act. Normal release requires evidence of no hazardous outstanding write or a proven storage-side fencing mechanism covering each potentially delayed phase. Keep barrier without auto-expiry if neither condition proven. Do not claim universal exactly-once delivery or automatic recovery. Safety takes priority over availability.

### 5.3 Consolidation finding and narrowly scoped fencing candidate

**API-AUD-01 (Critical):** previous API-04 intent/guard design alone does not prove stale-copy exclusion. Properties Service is not a transactional fence for Sheets. No finite fault injection sample proves absence of hidden retry. Default design remains conservative; do not release a write barrier based solely on positive marker or negative observation if outstanding copies cannot be excluded.

Google documents that a supplied `developerMetadata.metadataId` must be unique in a Spreadsheet and creation with an occupied ID is unsuccessful; batch subrequests apply atomically. This supplies a concrete **experimental storage-side duplicate-rejection candidate**: include creation of a stable explicit metadata ID in the very same batch as a phase's mutations. If a replay uses the same ID and duplicate rejection aborts all subrequests under actual concurrent execution, it cannot reapply that phase. Use no secret/financial values in metadata, reserve IDs per physical generation and phase, persist mapping in existing plan/guard, retain until no stale copy can ever apply; never recycle/delete solely for space. Qualification must include duplicate/collision, concurrent requests, late duplicate after newer write, PREPARED versus COMMITTED regression, capacity and metadata retention/backup. An experimental cancellation/tombstone using same ID may be considered only if it atomically excludes the original batch and its effect can be reconciled; it is not authorization to declare failure on absence. No independent unsafe marker rewrite. Metadata quotas/visibility and isolation matter; a fence for business batch alone does not protect earlier intent or cache writes. Test smallest isolated experiment first; no schema/table addition, no production metadata adoption until evidence. If this candidate is unsuitable, keep existing conservative barrier and evaluate alternative proven fence or isolated replacement; if routine correctness/operability cannot be demonstrated, escalate platform decision. This is a new delegated technical *qualification candidate*, not a confirmed storage primitive for CatatEmasku.

### 5.4 Recovery and replacement

Recovery coordinator under common lock: identify guard/operation/attempt, verify trusted instance and fixed physical target, read status/manifest/revision and records, classify evidence, return prior result or keep blocked. No background job required; on session open, status request or next attempt. For negative result require proof of nonapplication and no future effect; if evidence insufficient preserve uncertain indefinitely until safe manual reconciliation. Keep last verified snapshot only if provable; otherwise blocked. Status lookup owner-only. If resolution cannot be proven on original target, freeze writer, retain original file and evidence, reconcile actual business intent and all newer facts, restore to physically distinct file and generation with validated ledger. Pin old in-flight writes to old physical target; prevent old deployment/config/credentials from resolving new target; reject old instance requests and reconcile prior committed IDs. New generation alone cannot cancel already submitted request to same file. No production replacement/cutover without owner authorization and backup/restore verification. No rollback erasing post-backup transactions. Migration choice remains evidence-based clean start or verified selective migration, no fabricated cost/allocation/date, no demo, dedupe against opening balance, preserve manifest/quarantine/dependencies.

## 6. Qualification plan — lean execution, not release approval

59 source qualification entries (AQ 10 + AUTH-Q 13 + API-Q 16 + NUM-Q 6 + CON-Q 14) are retained in §10. Merge into six execution packets, not 59 independent harnesses. These packets are newly assigned planning IDs, not historical work packages or tests run. All status NOT RUN; a group PASS only after every applicable subscenario has direct evidence. Original AC/UXV/DB AC remain source obligations; first thin slice does not claim all 323 entries verified. Gate-specific residual coverage must be executed before relevant release.

| Packet | Goal / minimal experiment | Dependencies / exit |
|---|---|---|
| TQ-01 | Owner-only admission + runtime isolation: one minimal HTML shell and protected no-data RPC, owner/anonymous/second account/blank identity, logout/expiry, direct function denial, dev/prod target denial, mobile/desktop. Test deploying then accessing identity only if needed. Verify entropy, revocation and storage/log safety. | Authorized isolated Apps Script setup, no actual holdings. Stop if trusted caller cannot be established. |
| TQ-02 | Exact arithmetic and round-trip: local domain fixture + V8 and Sheets/RPC literal text round-trip; null/zero, large intermediate, six decimals, formula-like input, timezone, signed profit/rounding/residual, limits. | Local tests may start after code authorization in parallel with TQ-01; hosted round-trip uses isolated fixture. Must pass before ledger write slice. |
| TQ-03 | Atomic/consistent storage: smallest parent/detail/history/marker/revision batch on scratch file; invalid subrequest rollback, explicit encoding, two writers + reader, stale context, lock, boundary payload and integrity detection. | TQ-01 admission and TQ-02 exact persistence; fixture only. No claim of production atomicity from docs. |
| TQ-04 | Recovery/fencing: durable guard and intent interruptions, lost response, repeated/late/hidden send, phase regression, unresolved barrier, session race, restore to distinct target, cache isolation, quota/crash. Evaluate bounded duplicate-metadata candidate if needed; require actual platform semantics plus fault-injection evidence. | TQ-03; hard stop if late-copy exclusion or safe operational recovery unproven. Mock-only success insufficient. |
| TQ-05 | Contract and vertical slice: one owner starts session → records synthetic BUY → reloads → reads Emas Saya/Histori/Dashboard; extend to 6-tx fixture, allocation, correction/preview, same-date order, goal, pagination, unknown completeness, conflict and error UX. R06-R03 adapter incremental, no visual redesign. | TQ-01–04 critical proofs before private integration; fixture integration only, runtime status NOT RUN. |
| TQ-06 | Release-support qualification: public mapping/units/dates/fallback/license, cache failure/outage, migration inventory & backup/restore rehearsal, conditional zakat domain review, responsive HP/PC and realistic performance. | Market outage/manual/unknown fallback may allow fixture core independently; actual cutover and definitive zakat have own gates. Source inventory and user approval before real data. |

Parallelism: TQ-01 and local TQ-02 can proceed independently after specific execution authorization. TQ-03 and TQ-04 are critical-path platform experiments, not full app build. TQ-05 vertical slice after critical gates have evidence, not wait for full market/zakat. TQ-06 tasks may be scheduled when needed; do not bypass release gates. Critical issues stop further dependent work; no retry loops of unnecessary audits.

### 6.1 Evidence checklist and fault matrix

Each run must record ID, source Q IDs and ACs actually exercised, fixture checksum/version, code Git SHA, runtime/deployment version, environment/target alias, timestamp WITA/UTC, setup/preconditions, expected, actual, sanitized logs/result/row digest/revision, negative result and disposition PASS/FAIL/BLOCKED/NOT RUN. No raw session token/secret/real portfolio in evidence. Use source-controlled synthetic fixtures and explicit evidence location; proof from docs is capability, not run. Every failure needs cause, mitigation and rerun or retained blocker. A simulation is not live transport proof.

| Fault | Expected evidence / stop condition |
|---|---|
| Guard write ambiguous / crash before intent | No business batch submitted; marker isolation, late guard not conflated with new attempt; unsafe visibility => fail |
| Intent write pending / crash before send | No new conflicting write; no assumption absent row = failure; no late PREPARED overwriting COMMITTED |
| Invalid subrequest | All business facts unchanged; no misleading marker/revision |
| Lost response after success | Verify one result, unchanged on retry, no late duplicate after later commit |
| Timeout with no terminal evidence | Block; no blind retry or timer-based release |
| Delayed duplicate after marker | Cannot affect newer revision; test every write phase; absent proof => barrier/recovery only |
| Reader while writer active/uncertain | Consistent snapshot or explicit unavailable, never mixed facts |
| Logout before/after admission | Reject new write; admitted write preserved; no late UI disclosure |
| Recovery to replacement target | Old batch pinned to old file; old request/identity cannot address replacement; facts reconciled |
| Cache failure/late update | No business resend, no stale quote overwrite, no cross-range mutation |
| Limits and interruption | No partial ledger; safe blocked/recoverable outcome |

Runtime negative proof: record direct observation of rejection/cancellation or proven server-side exclusion. Do not treat timeout duration, repeated absence, or a few clean experiments as mathematical proof of no future late write. Check platform guarantees and adversarial mock sequences plus hosted test; report NOT PROVEN if only absence-of-failure. If necessary, remain safely unavailable and escalate feasibility of platform, not weaken correctness.

### 6.2 Reference expected results (not tests)

Six ledger events: opening 2×5g ANTAM Rp18m; buy 1×5g Rp11m; buy digital 3g Rp6m; buy digital 2g Rp4.5m; sell 1×5g Rp11.5m; sell digital 2g Rp4.6m. Active 13g (10g physical +3g digital), cost Rp26.3m, sold cost Rp13.2m, proceeds Rp16.1m, realized Rp2.9m. Valuation illustrative Rp29.75m (physical Rp2.3m/g, digital Rp2.25m/g), unrealized Rp3.45m (13.12% rounded). Opening not buy cash; buy cash Rp21.5m. All three physical cost allocations Rp2,333,333 + Rp2,333,334 + Rp2,333,333 = Rp7m, residue zero. Partial fixture cost known Rp30m, market Rp45.5m, matched P&L Rp4.5m PARTIAL, not Rp15.5m; no partial percent. Two devices with 5g both sell 4g: one commit leaves 1g, other conflict. Correction 2×5g Rp20m→21m after one sold Rp11.5m: remaining cost Rp10.5m and realized Rp1m, valid allocation unchanged. These expected arithmetic values come from BASE/DB/UX, no runtime evidence.

## 7. Shortest safe execution path and handoff

Next proposed package **CATAT-TQ-001 — Isolated Platform Qualification**, not yet authorized. Start with read-only repo access preflight and local source baseline check; if 404 persists request repository access for `uptplb3/catatemas` only, no repeated discovery. No obligation to block conceptual or local fixture work on GitHub access if a separately authorized local workspace exists. Before hosted qualification owner must authorize creation/use of isolated script and scratch Spreadsheet, scope, no actual data, no production and cost assumptions; confirm account and access without sharing secret in chat. Developer/Codex implements only minimal harness/test artifacts under approval; architect audits actual evidence. No production deployment or real data. No need to prepare entire project structure before proving platform viability.

| Order | Work / deliverable | Stop/go |
|---|---|---|
| 0 | Owner execution authorization + repo/access/target preflight | No changes until authorized; known 404 is unresolved access risk |
| 1 | TQ-01 + TQ-02 isolated capability evidence | AUTH/NUMERIC critical prerequisites; failed owner admission or exact storage blocks dependent writes |
| 2 | TQ-03 + TQ-04 minimal persistence and failure proofs | GATE-CONSISTENCY remains OPEN until safety and recovery verified; if not demonstrable evaluate alternative |
| 3 | First running vertical slice in development (TQ-05 subset): synthetic BUY + persisted readback + reload + shared projections | Use verified critical mechanisms; fixture only; no demo seeded into production |
| 4 | Extend existing slice to sale, opening, correction, realocation, manual references + full acceptance coverage | Incremental scope; preserve visual UX |
| 5 | TQ-06, integration CATAT-INT-001, actual data inventory/clean start decision, release UAT | All applicable gates and owner authorization before real data/cutover; conditional zakat only until domain gate |

Qualification scratch schema may be minimal for proving a primitive; it is NOT replacement for DB-SPEC. Full 13-sheet schema must be qualified before private integration. No claim that first slice = MVP completion. Manual valuation/unknown is safe fallback for unqualified source, not closure of automatic mapping. Keep cost/weight correctness as non-negotiable. No additional design work package unless evidence reveals material gap. Suggested post-authorization review checkpoint: single consolidated TQ evidence report with PASS/FAIL/BLOCKED/NOT RUN, exact remaining tests and recommendation GO / LIMITED GO (fixture-only) / NO-GO.

## 8. Remaining risks and release gates

| Gap | Current disposition |
|---|---|
| GAP-01 | Architecture/auth design established; owner identity, deployment, session, hosting/custom domain and isolation runtime pending |
| GAP-02 | Persistence/recovery design established; critical proof of guard/late-copy safety, atomicity, backup/restore pending |
| GAP-03 | Valuation policy decided; actual mapping, buyback, unit, date, source/license and stale/fallback qualification pending |
| GAP-04 | Exact arithmetic protocol established; runtime/parser/limits/round-trip/ordering pending |
| GAP-05 | Migration strategy established; actual source inventory, classification, dedupe and restore pending |
| GAP-06 | Zakat methodology, digital eligibility, haul, price authority pending; conditional only |
| GAP-07 | UX detail/conditional correction/ordering/responsive implementation pending, excluded scope remains deferred |
| GAP-08 | Conservative mixed-unknown model decided; execution verification pending |
| GAP-09 | Realistic volume, quotas, performance, usability and accessibility pending |

All 7 gates OPEN: GATE-AUTH (TQ-01, negative auth and revocation); GATE-NUMERIC (TQ-02, round-trip & deterministic cost); GATE-CONSISTENCY (TQ-03/04/05, no stale-copy overwrite, backup and consistent restore); GATE-MIGRATION (TQ-06, actual inventory/clean-start evidence, dedupe, reconciliation and owner-authorized cutover); GATE-VALUATION (TQ-06, qualified mapping/fallback, no silent switch); GATE-ZAKAT (TQ-06, domain evidence before definitive result); GATE-UAT (TQ-05/06, complete relevant AC/UXV, realistic responsive and acceptance plus release approval). Previous BASE risk register R01–10, findings F01–14, FIND-01–10, DBF-01–10 and DB-AUD-01–10, UX-F01–10/UX-R01–12 remain referenced in DB-SPEC §12 and BASE/UX; no implementation fix claimed. API-AUD-01 adds critical stale-copy finding; API-AUD-02: dev/prod isolation is not demonstrated by separate IDs alone; API-AUD-03: session revoke cannot be assumed confirmed after lost response; API-AUD-04: raw RPC errors/cursor/receipt defaults are unqualified. Repository access 404 and custom domain deferred. Standalone UXP unavailable. LocalStorage inventory and RPO/RTO/retention not decided or tested; define operational parameters in TQ-06 before production, owner involvement only for material tradeoff. No need to reopen DB schema; if candidate storage fencing requires new physical structure or migration, record decision before adoption.

## 9. Traceability — business/integrity contracts

| Source | Contract here | Primary evidence packet |
|---|---|---|
| BR-01, BR-02 | Physical eligible FIFO + explicit, digital per-account MWA | TQ-02,05 |
| BR-03 | Opening unknown/cut-off/no double counting | TQ-02,05,06 |
| BR-04, BR-05 | Smart entry/sale, product identity, historical eligibility | TQ-05 |
| BR-06 | Actual total only, no price rewrite | TQ-02,05,06 |
| BR-07 | Conditional correction/restore, receipt/revalidation, dependency | TQ-03,04,05 |
| BR-08 | Goal optional, immutable move details, lifecycle | TQ-05 |
| BR-09 | Compatibility, cache/manual fallback | TQ-05,06 |
| BR-10 | Shared projection, completeness-aware matched P&L | TQ-02,05 |
| BR-11 | Exact units, residual, WITA, stable ordering | TQ-02,05 |
| BR-12 | Shared base weight, separate conditional zakat | TQ-05,06 |
| NFR-01 | Owner boundary/session/security | TQ-01,04 |
| NFR-02 | Public/private separation; outage independence | TQ-01,05,06 |
| NFR-03 | Idempotency/version/atomicity/recovery | TQ-03,04,05 |
| NFR-04 | Determinism, exactness, audit | TQ-02,03,04,05 |
| NFR-05 | HP/PC, no manual sheet access | TQ-01,05,06 |
| NFR-06 | Error clarity and verified refresh | TQ-04,05 |
| NFR-07 | Modular, testable domain and adapters | TQ-02,05 |
| NFR-08 | Realistic quota/runtime/performance | TQ-03,04,06 |
| UXP-01–08 | Clarity, simplicity, efficiency, integrity, flexibility, separation, minimalism, automatic states; no new wizard | TQ-01–06, UX/UAT |

### 9.1 All system invariants — unchanged

| ID | Source invariant | Evidence packet |
|---|---|---|
| INV-01 | Saldo kepemilikan tidak negatif pada setiap urutan transaksi yang sah | TQ-02,03,05 |
| INV-02 | Jumlah keping fisik berupa bilangan bulat | TQ-02,05 |
| INV-03 | Alokasi penjualan sama dengan jumlah emas terjual | TQ-05 |
| INV-04 | Modal yang diketahui dapat direkonsiliasi antara modal aktif dan modal terjual; pool unknown tidak dipaksakan lengkap | TQ-02,05 |
| INV-05 | Modal unknown bukan nol | TQ-02,05 |
| INV-06 | Harga pasar tidak mengubah modal aktual | TQ-05,06 |
| INV-07 | Total alokasi tujuan termasuk Belum Dialokasikan sama dengan kepemilikan aktif | TQ-05 |
| INV-08 | Realokasi tidak mengubah berat atau modal | TQ-05 |
| INV-09 | Transaksi terhapus tidak dihitung dalam ledger aktif | TQ-05 |
| INV-10 | Input dan urutan yang sama menghasilkan keluaran deterministik, dengan referensi harga yang sama bila menghitung valuasi | TQ-02,05 |
| INV-11 | Retry penyimpanan tidak menggandakan transaksi | TQ-04 |
| INV-12 | Dashboard, Riwayat dan Zakat memakai saldo dasar yang sama | TQ-03,05,06 |
| INV-13 | Perhitungan zakat tidak mengubah kepemilikan | TQ-06 |
| INV-14 | Perubahan gagal tidak dianggap berhasil | TQ-03,04 |
| INV-15 | Data parsial tidak dinyatakan sebagai total lengkap | TQ-05 |

### 9.2 Acceptance handoff (source registers remain normative)

The original DB-SPEC §11.4 crosswalk is preserved by reference; the table below assigns execution packets to every source AC group. Overlaps are intentional. Exact scenario/expected in the sources remain mandatory. A packet PASS does not automatically close a related AC without scenario-specific evidence.

| Source register range | Primary packet / residual execution |
|---|---|
| BASE AC-01–07 | TQ-05 physical allocation/identity |
| BASE AC-08–13 | TQ-02,05 MWA/unknown/opening |
| BASE AC-14–18 | TQ-05 entry/actual amount |
| BASE AC-19–25 | TQ-05 correction/dependency/restore |
| BASE AC-26–29 | TQ-05 goal lifecycle |
| BASE AC-30–35 | TQ-06 mapping/valuation |
| BASE AC-36–40 | TQ-05 completeness and UI |
| BASE AC-41–45 | TQ-02,05 precision/order |
| BASE AC-46–50 | TQ-06 zakat/domain/shared state |
| BASE AC-51–54 | TQ-01,03,04 security/concurrency/retry |
| BASE AC-55 | TQ-06 migration |
| BASE AC-56 | TQ-06 HP/PC |
| BASE AC-57–58 | TQ-02,05 replay/mixed unknown |
| UXV-01–09 | TQ-05,06 navigation/holdings/mobile |
| UXV-10–22 | TQ-05,06 entry/sale/no market |
| UXV-23–28 | TQ-04,05 correction/recovery |
| UXV-29–37 | TQ-05 goals/accounts |
| UXV-38–45 | TQ-05,06 valuation/completeness |
| UXV-46–50 | TQ-06 zakat/read-only |
| UXV-51–56 | TQ-01–05 auth/state/precision |
| UXV-57–60 | TQ-06 responsive/usability |
| DB01-AC-01–14 | TQ-02,05,06 identity/domain/valuation |
| DB02-AC-01–15 | TQ-03,05,06 relationships/ownership |
| DB03-AC-01–40 | TQ-02,05,06 ledger/replay/valuation |
| DB04-AC-01–38 | TQ-05,06 goals/valuation |
| DB05-AC-01–42 | TQ-01–05 exactness/commit/recovery |
| DB06-AC-01–30 | TQ-01–06 physical schema/security/migration |
| DB07-AC-01–26 | TQ-04,06 migration/restore; document review AC evidence separate from runtime |

The 219 DB requirement IDs remain in DB-SPEC §10 with original provenance, not restated here. 205 DB AC, 58 BASE AC, 60 UXV are 323 register entries, not necessarily distinct tests. All remain NOT RUN at technical level. Document audits alone are not test execution.

## 10. Complete API decision and qualification register

### 10.1 API01-01–16 (OWNER CONFIRMED; platform candidates pending)

| ID | Semantic contract | Section | Proof packet |
|---|---|---|---|
| API01-01 | Preserve DB-SPEC | §0–5 | TQ-02–05 |
| API01-02 | Modular monolith / responsibility separation | §1 | TQ-05 |
| API01-03 | Owner-only HTML Service candidate | §1–2 | TQ-01 |
| API01-04 | Native RPC candidate | §1–3 | TQ-01,05 |
| API01-05 | Logical API independent of transport | §1,3 | TQ-05 |
| API01-06 | Domain independent of UI/Spreadsheet | §1,4 | TQ-02,05 |
| API01-07 | Backend authority over private facts/calculations | §1,3–5 | TQ-05 |
| API01-08 | Public/private separation | §1–2 | TQ-01,06 |
| API01-09 | Public outage does not block actual records | §3.3,4 | TQ-06 |
| API01-10 | Authorization boundary for private operations | §2 | TQ-01 |
| API01-11 | No production credentials/data in public frontend/repo | §1–2 | TQ-01 |
| API01-12 | Physical dev/prod separation | §1–2 | TQ-01 |
| API01-13 | Single repository | §1,7 | Preflight |
| API01-14 | Separate app/API/schema/calculation versions | §1,3–4 | TQ-02,05 |
| API01-15 | Batch read/consolidated response | §3.3,4 | TQ-03,05 |
| API01-16 | Evidence-based platform change, preserve integrity | §5–8 | TQ-04 |

### API02 — delegated technical decisions

| ID | Semantic decision | Prior trace | Section | Proof packet |
|---|---|---|---|---|
| API02-TD01 | Google-managed owner authentication | NFR-01 | §2 | TQ-01 |
| API02-TD02 | Owner-only fail-closed identity | API01-10 | §2 | TQ-01 |
| API02-TD03 | Server-enforced application session | UX §3.3 | §2 | TQ-01 |
| API02-TD04 | Independent multi-device sessions | CTX-01/NFR-05 | §2 | TQ-01 |
| API02-TD05 | Protected RPC boundary | API01-04/10 | §2–3 | TQ-01 |
| API02-TD06 | Server-side revocation | GATE-AUTH | §2 | TQ-01 |
| API02-TD07 | Session-aware commit coordination | DB05-31/32/40 | §2,5 | TQ-04 |
| API02-TD08 | Hardening and targeted qualification | API01-11/16 | §2,6 | TQ-01 |

### API03 — delegated technical decisions

| ID | Semantic decision | Prior trace | Section | Proof packet |
|---|---|---|---|---|
| API03-TD01 | Use-case-oriented API | API01-05/NFR-07 | §3 | TQ-05 |
| API03-TD02 | Single protected dispatcher | API01-10/API02-TD05 | §3 | TQ-01 |
| API03-TD03 | Standard envelope | NFR-06 | §3 | TQ-05 |
| API03-TD04 | Canonical string serialization | DB05-09–13 | §3–4 | TQ-02 |
| API03-TD05 | Unified command processing | DB03/05/06 | §3,5 | TQ-05 |
| API03-TD06 | Conditional preview–commit | BR-07/UX-04 | §3.2 | TQ-05 |
| API03-TD07 | Server-bound preview receipt | DB05-26/27 | §3.2 | TQ-05 |
| API03-TD08 | Historical sale eligibility | BR-05/UX-F03/07 | §3.2 | TQ-05 |
| API03-TD09 | Operation ID and recovery | DB05-33–41 | §5 | TQ-04 |
| API03-TD10 | Shared domain engine | BR-01–12/API01-06 | §1,3 | TQ-02,05 |
| API03-TD11 | Completeness-aware output | INV-05/15 | §3.3 | TQ-05 |
| API03-TD12 | Versioned read/pagination | DB05-25/NFR-08 | §3.3,4 | TQ-03,05 |
| API03-TD13 | Structured errors/safe retry | NFR-03/06 | §3.4,5 | TQ-04,05 |
| API03-TD14 | Market and zakat separation | BR-09/12 | §3.3 | TQ-06 |

### API04 — delegated technical decisions

| ID | Semantic decision | Prior trace | Section | Proof packet |
|---|---|---|---|---|
| API04-TD01 | Exact Arithmetic Core | DB05-09–18 | §4 | TQ-02 |
| API04-TD02 | BigInt candidate/exact fallback | GATE-NUMERIC | §4 | TQ-02 |
| API04-TD03 | Explicit Sheets cell updates | DB06-07/28/29 | §4 | TQ-02,03 |
| API04-TD04 | Common-lock consistent reads | DB05-42 | §4 | TQ-03 |
| API04-TD05 | Serialized controlled atomic batch | DB05-30–38 | §5 | TQ-03 |
| API04-TD06 | Durable pre-send guard | DB05-36/41 | §5.1–3 | TQ-04 |
| API04-TD07 | Manifest-bound intent | DB06-26 | §5.1 | TQ-04 |
| API04-TD08 | Fingerprint/attempt identity | DB05-33–35 | §5.1 | TQ-04 |
| API04-TD09 | Session-aware admission | API02-TD07 | §2,5 | TQ-04 |
| API04-TD10 | Signed context-bound receipt | API03-TD07 | §3.2 | TQ-05 |
| API04-TD11 | Evidence-based outcome | DB05-39–41 | §5.2 | TQ-04 |
| API04-TD12 | Late-write barrier no expiry | DB-AUD-05–07 | §5.2–3 | TQ-04 |
| API04-TD13 | Isolated replacement recovery | DB07-23–27 | §5.4 | TQ-04 |
| API04-TD14 | Runtime budget/cache isolation | NFR-03/04 | §4,5 | TQ-03,04,06 |
| API04-TD15 | Targeted fault qualification | DB05-45 | §6 | TQ-04 |

### 10.5 API-05 consolidation decisions (new, delegated)

| ID | Decision | Reason / status |
|---|---|---|
| API05-TD01 | Six TQ packets; retain all 59 source Q IDs | Lean execution, not reduced coverage |
| API05-TD02 | Stale-copy exclusion required even after verified effect | Critical finding; no barrier release without proof |
| API05-TD03 | Evaluate unique developer metadata fence in bounded isolated experiment if needed | Candidate only; no production adoption |
| API05-TD04 | First vertical slice synthetic BUY plus readback/reload after critical proofs | Shortest safe functional path |
| API05-TD05 | Explicit evidence register and conditional phase gates | No material action without authorization |

### 10.6 Original qualification register → execution packet

Every source entry retains its ID and semantic expected result. Additional subcases under §6 do not change original counts. All rows NOT RUN.

| Original ID | Qualification | Required evidence | Primary packet | Status |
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

## 11. Consolidation audit and disposition

Design findings API-AUD-01–04 are explicit refinements, not previously approved owner decisions. Defaults such as API version and calculation policy version naming, RESOURCE_BUSY, signed cursor, numeric/payload/session/receipt limits, and possible metadata fence are delegated technical decisions or qualification candidates. The source contract wins if any material conflict appears. This document intentionally uses bilingual technical terminology for developer/Codex handoff, not new UI copy.

CATAT-API-001 design deliverable is complete at document level **PASS WITH CONDITIONS**; API-01 owner confirmed, API-02–05 technically decided. Implementation readiness remains NOT READY; no qualification executed, all 7 gates OPEN, repo access unresolved, domain/legacy inventory pending. No new Product Owner decision on technical details is necessary now; execution approval for the isolated package is still necessary.

## 12. Official technical references (checked 2026-12-13)

- Google Apps Script web app access/execution: https://developers.google.com/apps-script/manifest/web-app-api-executable
- Caller versus execution identity: https://developers.google.com/apps-script/reference/base/session
- Native RPC, private helper and async behavior: https://developers.google.com/apps-script/guides/html/communication
- Lock scope: https://developers.google.com/apps-script/reference/lock
- Properties Service: https://developers.google.com/apps-script/guides/properties
- Sheets atomic batch: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate
- Sheets timeout and quotas: https://developers.google.com/workspace/sheets/api/limits
- Apps Script quotas: https://developers.google.com/apps-script/guides/services/quotas
- Duplicate developer metadata ID rejection candidate: https://developers.google.com/workspace/sheets/api/guides/metadata
- Metadata ID uniqueness and location/visibility: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.developerMetadata

Docs are capability evidence only, not proof of runtime, absence of hidden retry, snapshot isolation or operational recovery.

## 13. Document audit evidence

Programmatic checks on document registers and original source files (not application tests):

| Check | Count | Result |
|---|---:|---|
| DB01 requirements (source) | 15 | PASS (exact unique IDs) |
| DB02 requirements (source) | 18 | PASS (exact unique IDs) |
| DB03 requirements (source) | 33 | PASS (exact unique IDs) |
| DB04 requirements (source) | 40 | PASS (exact unique IDs) |
| DB05 requirements (source) | 45 | PASS (exact unique IDs) |
| DB06 requirements (source) | 38 | PASS (exact unique IDs) |
| DB07 requirements (source) | 30 | PASS (exact unique IDs) |
| DB01 AC (source) | 14 | PASS (exact unique IDs) |
| DB02 AC (source) | 15 | PASS (exact unique IDs) |
| DB03 AC (source) | 40 | PASS (exact unique IDs) |
| DB04 AC (source) | 38 | PASS (exact unique IDs) |
| DB05 AC (source) | 42 | PASS (exact unique IDs) |
| DB06 AC (source) | 30 | PASS (exact unique IDs) |
| DB07 AC (source) | 26 | PASS (exact unique IDs) |
| BASE AC (source) | 58 | PASS (exact unique IDs) |
| UXV (source) | 60 | PASS (exact unique IDs) |
| INV (output) | 15 | PASS (exact unique IDs) |
| API01 requirements | 16 | PASS (exact unique IDs) |
| API02-TD | 8 | PASS (exact unique IDs) |
| API03-TD | 14 | PASS (exact unique IDs) |
| API04-TD | 15 | PASS (exact unique IDs) |
| API05 new decisions | 5 | PASS (exact unique IDs) |
| AQ | 10 | PASS (exact unique IDs) |
| AUTH-Q | 13 | PASS (exact unique IDs) |
| API-Q | 16 | PASS (exact unique IDs) |
| NUM-Q | 6 | PASS (exact unique IDs) |
| CON-Q | 14 | PASS (exact unique IDs) |
| Logical operation register | 26 | PASS count |
| Qualification mapping | 59 | PASS unique IDs, mapped once, NOT RUN |
| Physical schema in DB-SPEC | 149 | PASS 13 sheet dictionary fields |

| Source file | Recomputed SHA-256 | Match previous baseline |
|---|---|---|
| CATAT-BASE-001.md | `be62121ed19c90d589429e72481256d19ef3c4e202fb350565380148dbaf71bb` | MATCH |
| CATAT-UX-SPEC-001.md | `ff32a145eb02d31c09328f2846f730b505c33a0ca24b290811119e47f575332c` | MATCH |
| CATAT-DB-SPEC-001.md | `a277385dc2bb2d5da024347a12530862a674b203062b64d1f13fb376974b67b2` | MATCH |
| CatatEmasku_UX_Prototype_R06_R03.html | `9e3931524ed40dee161f21ab3e0cd3ba633e918e882275fe206eab4033569b28` | MATCH |
| CatatEmasku_MomenEmas_R06.html | `5a41907a63edac1b62fc906dad73e4d47827d24162abab9f081e80a42f66cb8d` | MATCH |

Qualification packet distribution (primary mapping only):

| Packet | Original Q IDs | Executed |
|---|---:|---:|
| TQ-01 | 16 | 0 |
| TQ-02 | 8 | 0 |
| TQ-03 | 7 | 0 |
| TQ-04 | 14 | 0 |
| TQ-05 | 12 | 0 |
| TQ-06 | 2 | 0 |

Semantic audit: checked precedence, transaction invariants, conditional confirmation, exact serialization, owner-only scope, recovery gap, migration and stage gates against source sections. Technical choices preserved semantically, not verbatim. Traceability audit verifies ID continuity and packet assignment, not correctness of future implementation or exhaustive test coverage. Original UX/DB source scenario details remain authoritative. No source file changed.

**Final disposition:** CATAT-API-001 COMPLETE (design deliverable), PASS WITH CONDITIONS; CATAT-TQ-001 proposed / READY FOR AUTHORIZATION; all runtime tests NOT RUN; production implementation/integration NOT READY.
