# AGENTS.md — CatatEmasku

## Mandate
You are a technical contributor to CatatEmasku, a personal single-owner gold portfolio app, not an ERP. Follow approved business rules, UX and integrity contracts; avoid rediscovery, overengineering and unnecessary approval prompts. Read README, governance/PROGRESS, BACKLOG and RISK_REGISTER, then relevant baseline/specification sections and qualification register before work.

## Authority and precedence
Latest explicit Product Owner decision > CATAT-BASE-001 (business scope/rules/invariants) > UX-SPEC (approved behavior) > DB-SPEC (database) > API-SPEC (technical contract and explicit refinements) > R06-R03 prototype evidence > legacy/historical notes. Resolve routine technical details under delegated authority; record rationale. Escalate only material scope, business, platform/cost, security/integrity risk, actual data/migration or release decisions. Do not silently weaken invariant or override a conflicting contract. ChatGPT is Software Architect/reviewer; Codex is authorized engineering executor; owner retains material decisions and execution approvals.

## Current authorization
CATAT-DOC-001 authorizes documentation and unchanged reference files on main only. No implementation, test execution, remote project/Spreadsheet creation, deployment, migration, real data access, secrets or qualification mutation. Next preflight is read-only and must be separately scoped; actual TQ work requires explicit execution authorization. Do not infer permission from a plan or technical delegation. Future code changes on review branch, no default-branch merge or release without authorization. No force push/history rewrite.

## Technical non-negotiables
- Owner-only GAS HTML Service/native RPC candidate; verified caller identity, server-side session/revocation, protected dispatcher; no demo auth or public private-data endpoints. Effective user is not caller proof.
- Single private Spreadsheet, 13 sheets/149 columns, no schema expansion without justification and change control. Exact canonical text, integer micrograms/IDR, rational arithmetic and deterministic rounding; no floating-point ledger approximations. Distinguish unknown, zero, partial, invalid and empty.
- Shared replay engine; physical FIFO/explicit lot allocation, digital MWA per account/product, goals optional. Persist facts/allocations, not derived independent balances; backend authoritative. Actual total only, no invented legacy data.
- Atomic business batch + history/operation marker/revision; durable intent and pre-send guard, one controlled writer, coordinated readers. Stable operation ID, canonical fingerprint, instance fence, revision/version checks, no blind retry. No barrier expiry or unsafe status regression. COMMITTED alone does not exclude delayed duplicate sends. Developer metadata fence remains a candidate; prove all phases and retention/capacity. If uncertainty remains, fail closed; isolated replacement requires reconciliation and owner authorization.
- Public market failure must not corrupt ledger; qualified mapping/unknown/manual fallback; zakat conditional until domain proof. No secrets, actual holdings or backup data in Git, client logs or public HTML.
- R06-R03 and R06 are reference-only; fixture/demo credentials are not security controls. Do not execute/deploy them by default.

## Workflow / evidence
Keep work packages small. Read actual HEAD, scope, prerequisites, target identity and relevant source IDs. Record version/hash, expected/actual, test type (local/mock/live), timestamp, sanitized evidence, limitations and PASS/FAIL/BLOCKED/NOT RUN. No PASS by documentation or absence of an observed failure. Stop on critical blocker; keep gates OPEN until reviewed evidence supports closure. Update progress/backlog/risk/test status only on actual evidence, preserve historic IDs. No secret or raw owner identity in evidence. For documentation edits, preserve immutable source artifacts, use explicit change records and update checksums only when authorized. Report diff, commit SHA and verification; prefer least privilege and no unnecessary new resources.
