# CATAT-TQ-001A — Source & Evidence Synchronization

Date: 2026-12-15 WITA. Work authorized by Product Owner: source/evidence synchronization on existing review branch, regression verification, governance reconciliation. No merge, new Google resource, deployment, real data or gate closure. Disposition: **LIMITED GO for isolated hosted readiness; hosted NOT RUN; 0/59 Q closed; seven gates OPEN.**

## 1. Baseline and traceability
- Main baseline: d411c64ae973ba5c668495b19ada0edcedd93a63; review parent: 1bd1eed12529dcd8c742324c6051701792788dfd; original harness: 44242673f834fcde563e8c2b9014b3d3e69ce809. Original [REPORT](REPORT.md), [TAP](local-and-simulation.tap.txt), source commits and seven immutable baseline artifacts retained. No new business/schema/API decision. This report identifies the proposed patch by exact content hashes (commit containing this report is identified by Git history).
- Codex preflight, 13 Dec 2026 WITA: temporary checkout and remote HEAD matched baseline; 7/7 SHA256 checks, 59 Q rows NOT RUN, working tree clean; Git 2.56.1, sha256sum 9.7, Node 24.22.3, Python 3.12.14, Chromium 156 available; clasp absent. Google endpoint responses showed reachability only; no verified Apps Script account OAuth, deployment or Sheets writes. These preflight runtime observations are reported by Codex, not independently repeated.
- Original Codex qualification: 17 local + 5 simulations = 22/22 PASS on Node 24.22.3, source 44242673, fixture SHA-256 74b0dd0d9a577b46d4255fc1d125c6b8e864397a6b20386074048876fd927d82. All 24 relevant Q IDs BLOCKED for closure, hosted NOT RUN. No source acceptance case closed by these checks.

## 2. TQR-06 parser compatibility patch
Owner observed ParseError Unexpected token ILLEGAL at Numeric.gs line 18 and Fixture.gs line 28. Local originals match remote Git blob hashes. Both previously supplied fixes are byte-identical. The patch replaces only decimal BigInt literals with BigInt("digits"), preserving unary minus, exponentiation, arithmetic, test vectors and expected results. No Number fallback, no algorithm or contract change. The user reports all five GAS files saved after applying the fix; actual remote project file contents/runtime still unverified.

| File | Original Git blob | Patched Git blob | Patched SHA-256 | Replacements |
|---|---|---|---|---:|
| Numeric.js | 9c7a84bdffbed99139abd9a2635e90fd6b9d7086 | 7d96be4f7d8829aceab4c4590054e8f6430d2649 | 919551b6dcf048b6f5f57bb1941c95a8b9a0b8774e97b673d7e75e13e5db96a4 | 15 |
| Fixtures.js | 81a216ba4e7a65b852ac6feaed775d1e085f8ecb | 78a2e154c287e217fca66fe1cf6a6b88789c52d2 | daa8124110bdcd27d014d78aa7700e4c0b22939b014751e7ba949745bc10d5aa | 32 |

### Independent regression (2026-12-15 00:48 UTC / 08:48 WITA)
Runtime Node v22.16.0, local temporary filesystem only. Code.gs, Index.html, appsscript.json and qualification.test.cjs were reconstructed from retrieved GitHub source and each byte identity verified with Git blob SHA before running the original unmodified test runner. The two patched JS files were verified against the user-facing .gs fixes. Command from harness directory: `node --test --test-reporter=tap qualification.test.cjs`. Result: 22 tests, 22 PASS, 0 FAIL, 0 skipped (17 LOCAL, 5 SIM). Raw [TAP](parser-regression-2026-12-15.tap.txt). SHA-256 of raw TAP: 865f6a1a7f2bdc835fb4dc317ab3a11668ba7150918ed6e870c42c0b9c9bdd1d.
Additional checks: Node --check both JS files; 47 literal replacements, zero remaining decimal BigInt literals; all 16 vector IDs, Q mappings, expected values and actual outputs equal original; separate Node VM script-mode without module, 16/16 matched. These overlap the suite, not 32 additional Q cases. No hosted Google service was invoked by the suite. All Google services and clocks in the simulation are stubs.
Unchanged test inputs Git blobs: Code.gs 1d436dfd078c229de37f362e31ec06ee284dba0c; Index.html bdab4d3be508bc0d4e9509e839413f9b8b9213b1; appsscript.json c7f446a2428105370627f21a8df2649f8eb41ec8; qualification.test.cjs 4575d9298d1af3ddc481ad3135dcfbe3a484ec10. The historical fixture version label stays v1 because expected semantics are unchanged; use the patched file hash to distinguish byte versions. Actual BigInt constructor and operators in GAS V8 remain unproved.

## 3. Scratch setup evidence (connector, not Apps Script)
13 Dec 2026: ChatGPT located the existing scratch (not created by this work), changed title to CATAT-TQ-001A-<32 lowercase hex nonce>, renamed Sheet1 to fixture, set literal SYNTHETIC-ONLY:<same nonce> in A1; did not change sharing. Read-back verified. 15 Dec 2026: repeated read-only checks through connected Drive and Sheets, confined to target metadata and fixture!A1:I2.
| Expected | Actual | Status |
|---|---|---|
| Same existing native scratch | Same file, one tab fixture (sheetId 0) | MATCH |
| Title contains nonce; marker exactly matching as stringValue | Yes, literal A1 | MATCH |
| Timezone Asia/Makassar | Asia/Makassar | MATCH |
| Locale Indonesia | in_ID | MATCH |
| No shared users/public permission | shared=false; one user/owner permission returned | MATCH (file metadata only) |
| A2:I2 empty | No userEnteredValue in row 2; rest of A1:I2 empty except marker | MATCH |
Real target ID, nonce, email, credentials and tokens deliberately omitted from Git; use authorized session configuration. Connector access is not proof of GAS execution principal identity/ACL; no permission denial against a separate file tested. The visual browser view is not verified; API metadata and literal values were checked. No resource changes or fixture writes during this synchronization.

Owner-reported setup: existing standalone CATAT-TQ-001A, Code.gs, Numeric.gs, Fixtures.gs, Index.html, appsscript.json saved; HMAC key generated locally and saved. No secret value read or copied to evidence. Current TQ_OWNER_EMAIL, TQ_SCRATCH_ID/NONCE, TQ_ENABLE_SHEETS=false, TQ_SHORT_EXPIRY=false, advanced Sheets, exact GAS source, runtime, manifest, OAuth, actual deployment and principal isolation are NOT VERIFIED. Do not assume missing or create duplicate resources. No Codex post-setup hosted evidence exists at parent review HEAD.

## 4. Technical review / risk disposition
- TQR-01: spreadsheet OAuth scope is broad across files available to the executing principal; isolate account, verify effective denial separately; do not enable fixture writes yet.
- TQR-02: Index.html busy gate suppresses logout while RPC pending; ordinary revoke tests do not prove concurrent revoke or stale response safety. Follow AUTH-Q10/11 at TQ-04/05.
- TQR-03/04: narrow digital fixture replay, incomplete physical/reallocation and decimal/rational price coverage. Preserve source AC obligations.
- TQR-05: Sheets/Lock/Properties are simulations in suite; live proof pending.
- TQR-06: patch locally regression PASS; GAS parser/runtime still unverified.
- TQR-07: private helper RPC catch treats any transport/application failure as unavailable; distinguish actual platform denial from bad arguments or transport error. Do not close AUTH-Q09/API-Q01 from this alone.
- API-AUD-01–04 remain open. Stale duplicate exclusion, session late-write/revoke race, target permissions, receipt/cursor/resource bounds not proven. Metadata ID fence is an experiment candidate only. Separate files alone do not establish ACL. No timer-based barrier release.
- Clarifications for later qualification, not design changes: memory-only app session is per browser runtime/tab, not necessarily persistent per device across reload; ensure cross-tab/reopen semantics in AUTH-Q08 and UAT. Existing S12 dictionary does not define pending_operation_id: reconcile guard/operation evidence before TQ-03/04; do not add a key/column or rely on it without explicit documented design decision. API-SPEC §12 historical “checked” label cannot be independently substantiated by the prior assistant's retrieved-source evidence; treat the linked official references as pointers requiring verification before relying on provider behavior. No external documentation recheck claimed in this package.

## 5. Next executable action (no new planning)
1. Verify actual access to existing Apps Script project (official authorized API or authenticated browser), owner principal, five files against patched Git blobs, manifest/service and property presence/format only; never read/log secret value. Keep TQ_ENABLE_SHEETS=false. If no authenticated route, owner supplies only editor actions/login/consent necessary. No credentials in chat, no unnecessary new resource. No automatic deployment during this sync.
2. After existing authorization/prerequisites are verified, run read-only marker check, private versioned /exec owner/anonymous/other-account negative matrix and native RPC session tests. Probe BigInt/16 vectors in V8 without Sheet write. Distinguish local, simulation, provider denial and app denial; use actual deployed source fingerprint, sanitized evidence.
3. Only after trusted caller, target and effective permission verified, enable scratch write for the defined round-trip; inspect actual entered types and restore enable flag false. Stop if ambiguity, no blind retry. Preserve Q/AC gap if scenario unavailable.
4. Review evidence before dependent TQ-03/04. No merge main in this package; main remains documentation baseline. Production NOT READY. No live Q/AC PASS or gate closure.

[Qualification register](../../../docs/qualification/TEST_REGISTER.md) and [progress](../../../docs/governance/PROGRESS.md) reconcile this checkpoint; original acceptance and source documents unchanged.
