const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');
const numeric = require('./Numeric.js');
const fixtures = require('./Fixtures.js');
const manifest = require('./appsscript.json');

const read = name => fs.readFileSync(require.resolve('./' + name), 'utf8');

for (const [id, q, vector] of fixtures.vectors) {
  test('LOCAL ' + q + ' ' + id, context => {
    const actual = vector.run(numeric);
    context.diagnostic(JSON.stringify({ expected: vector.expected, actual }));
    assert.deepEqual(actual, vector.expected);
  });
}

test('LOCAL AUTH-Q12 static entry points, private manifest and browser source', context => {
  const entries = [...read('Code.gs').matchAll(/^function (\w+)\(/gm)]
    .map(match => match[1]).filter(name => !name.endsWith('_')).sort();
  const expected = ['closeSession', 'dispatch', 'doGet', 'getSessionContext', 'openSession'];
  assert.deepEqual(entries, expected);
  assert.deepEqual(manifest.webapp, { access: 'MYSELF', executeAs: 'USER_DEPLOYING' });
  assert.equal(manifest.runtimeVersion, 'V8');
  assert.doesNotMatch(read('Index.html'), /localStorage|sessionStorage|document\.cookie|console\./);
  assert.doesNotMatch(read('Code.gs'), /Session\.getEffectiveUser|console\.|Logger\./);
  const browserScript = read('Index.html').split('<script>')[1].split('</script>')[0];
  assert.doesNotThrow(() => new vm.Script(browserScript));
  context.diagnostic('expected five entries, MYSELF/V8, no browser persistence or explicit logs; actual matched source checks');
});

function qualification() {
  const owner = 'fixture-owner@example.invalid';
  const scratchId = 'synthetic-scratch-id';
  const nonce = '0'.repeat(32);
  const props = new Map([
    ['TQ_OWNER_EMAIL', owner],
    ['TQ_HMAC_KEY', '1'.repeat(64)], // Deterministic mock key only. Never deploy.
    ['TQ_SCRATCH_ID', scratchId],
    ['TQ_SCRATCH_NONCE', nonce],
  ]);
  let storedRow = [];
  let reads = 0;
  let writes = 0;
  const state = { caller: owner, marker: 'SYNTHETIC-ONLY:' + nonce, time: 1800000, coerce: false };
  class Clock extends Date {
    static now() { return state.time; }
  }
  const api = vm.createContext({
    Date: Clock,
    Session: { getActiveUser: () => ({ getEmail: () => state.caller }) },
    HtmlService: {
      createHtmlOutput: output => output,
      createHtmlOutputFromFile: file => ({ setTitle: () => file }),
    },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: key => props.get(key) ?? null,
      setProperty: (key, value) => { props.set(key, value); },
      deleteProperty: key => { props.delete(key); },
      getProperties: () => Object.fromEntries(props),
    }) },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'sha256' },
      getUuid: crypto.randomUUID,
      computeHmacSha256Signature: (value, key) => crypto.createHmac('sha256', key).update(value).digest(),
      computeDigest: (algorithm, value) => crypto.createHash(algorithm).update(value).digest(),
    },
    Sheets: { Spreadsheets: {
      get(id, request) {
        reads++;
        assert.equal(id, scratchId);
        const records = [{ values: [{ userEnteredValue: { stringValue: state.marker } }] }];
        if (request.ranges[0].endsWith('I2')) records.push({ values: storedRow });
        return { spreadsheetId: id, properties: { title: 'CATAT-TQ-001A-' + nonce, timeZone: 'Asia/Makassar' },
          sheets: [{ properties: { sheetId: 7, title: 'fixture' }, data: [{ rowData: records }] }] };
      },
      batchUpdate(body, id) {
        writes++;
        assert.equal(id, scratchId);
        assert.equal(body.requests.length, 1);
        const { range, rows, fields } = body.requests[0].updateCells;
        assert.deepEqual(JSON.parse(JSON.stringify(range)), {
          sheetId: 7, startRowIndex: 1, endRowIndex: 2, startColumnIndex: 0, endColumnIndex: 9,
        });
        assert.equal(fields, 'userEnteredValue');
        storedRow = JSON.parse(JSON.stringify(rows[0].values));
        if (state.coerce) storedRow[0].userEnteredValue = { numberValue: 9007199254740992 };
        assert.deepEqual(storedRow[3], {});
        assert.deepEqual(storedRow[7], { userEnteredValue: { stringValue: '=1+1' } });
      },
    } },
  });
  for (const file of ['Numeric.js', 'Fixtures.js', 'Code.gs']) vm.runInContext(read(file), api, { filename: file });
  const call = (token, overrides = {}) => api.dispatch({
    api_version: '1.0.0', request_id: '00000000-0000-4000-8000-000000000001', operation: 'echo', payload: {},
    session_token: token, database_instance_id: 'catat-tq-001a-scratch', ...overrides,
  });
  const open = () => {
    const result = api.openSession();
    assert.equal(result.status, 'OK');
    return result.data.session_token;
  };
  return { api, call, open, state, props, counts: () => ({ reads, writes }) };
}

test('SIM AQ-01 AUTH-Q01 AUTH-Q03 AUTH-Q04 caller only', () => {
  const t = qualification();
  assert.equal(t.api.doGet(), 'Index');
  assert.equal(t.call(t.open()).status, 'OK');
  for (const caller of ['', 'other@example.invalid']) {
    t.state.caller = caller;
    assert.equal(t.api.doGet(), 'Access denied.');
    assert.equal(t.api.getSessionContext().error.code, 'FORBIDDEN');
    assert.equal(t.api.openSession().error.code, 'FORBIDDEN');
    assert.equal(t.call('0'.repeat(64)).error.code, 'FORBIDDEN');
  }
  assert.deepEqual(t.counts(), { reads: 0, writes: 0 });
});

test('SIM AQ-04 AUTH-Q05 AUTH-Q06 AUTH-Q07 AUTH-Q08 AUTH-Q12 verify session lifecycle', () => {
  const t = qualification();
  const first = t.open();
  const second = t.open();
  assert.ok(first !== second);
  assert.equal(t.call(null).error.code, 'AUTH_REQUIRED');
  assert.equal(t.call('0'.repeat(64)).error.code, 'AUTH_REQUIRED');
  assert.equal(t.call(first).status, 'OK');
  const digest = crypto.createHash('sha256').update(first).digest('hex');
  assert.equal(t.props.has('session.' + digest), true);
  assert.equal(JSON.stringify([...t.props]).includes(first), false);
  assert.equal(t.api.closeSession(first).data.revoked, true);
  assert.equal(t.api.closeSession(first).data.revoked, true);
  assert.equal(t.call(first).error.code, 'AUTH_REQUIRED');
  assert.equal(t.call(second).status, 'OK');
  t.state.time += 1800000;
  assert.equal(t.call(second).error.code, 'SESSION_EXPIRED');

  const absolute = t.open();
  for (let tick = 0; tick < 47; tick++) {
    t.state.time += 900000;
    assert.equal(t.call(absolute).status, 'OK');
  }
  t.state.time += 900000;
  assert.equal(t.call(absolute).error.code, 'SESSION_EXPIRED');
});

test('SIM AQ-10 AUTH-Q13 API-Q01 reject unknown dispatch and target before Google I/O', () => {
  const t = qualification();
  const token = t.open();
  assert.equal(t.call(token, { operation: 'fixtureRoundTrip_' }).error.code, 'INVALID_REQUEST');
  assert.equal(t.call(token, { operation: 'constructor' }).error.code, 'INVALID_REQUEST');
  assert.equal(t.call(token, { database_instance_id: 'synthetic-foreign-alias' }).error.code, 'TARGET_REJECTED');
  assert.equal(t.call(token, { payload: { scratchId: 'synthetic-foreign-id' } }).error.code, 'INVALID_REQUEST');
  assert.deepEqual(t.counts(), { reads: 0, writes: 0 });
});

test('SIM AQ-06 API-Q03 NUM-Q03 verify update encoding, read types and scratch marker', () => {
  const t = qualification();
  const token = t.open();
  const request = { operation: 'fixture.roundTrip', payload: { values: fixtures.wire } };
  assert.equal(t.call(token, request).error.code, 'NOT_CONFIGURED');
  assert.deepEqual(t.counts(), { reads: 0, writes: 0 });

  t.props.set('TQ_ENABLE_SHEETS', 'true');
  t.state.marker = 'synthetic-nonmatching-marker';
  assert.equal(t.call(token, request).error.code, 'TARGET_REJECTED');
  assert.deepEqual(t.counts(), { reads: 1, writes: 0 });

  t.state.marker = 'SYNTHETIC-ONLY:' + '0'.repeat(32);
  const response = t.call(token, request);
  assert.equal(response.status, 'OK');
  assert.deepEqual(JSON.parse(JSON.stringify(response.data.values)), fixtures.wire);
  assert.deepEqual(t.counts(), { reads: 3, writes: 1 });

  t.state.coerce = true;
  const mismatch = t.call(token, request);
  assert.equal(mismatch.status, 'UNCERTAIN');
  assert.equal(mismatch.error.code, 'EVIDENCE_MISMATCH');
  assert.deepEqual(t.counts(), { reads: 5, writes: 2 });
});

test('SIM NUM-Q01 NUM-Q02 NUM-Q04 NUM-Q05 NUM-Q06 hosted entry returns same portable vector outputs', () => {
  const t = qualification();
  const response = t.call(t.open(), { operation: 'numeric.probe' });
  assert.equal(response.status, 'OK');
  assert.equal(response.data.result.length, fixtures.vectors.length);
  assert.ok(response.data.result.every(vector => vector.matched));
});
