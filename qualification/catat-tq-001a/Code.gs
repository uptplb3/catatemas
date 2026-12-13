// Isolated qualification harness. All Google services are server-side.
const TQ_SESSION_PREFIX = 'session.';
const TQ_DEFAULT_EXPIRY = { absolute: 43200000, idle: 1800000 };
const TQ_SHORT_EXPIRY = { absolute: 60000, idle: 15000 };
const TQ_TOKEN = /^[0-9a-f]{64}$/;
const TQ_INSTANCE = 'catat-tq-001a-scratch';
const TQ_REQUEST_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const TQ_OPERATIONS = ['echo', 'numeric.probe', 'fixture.roundTrip'];
const TQ_ERRORS = ['FORBIDDEN', 'AUTH_REQUIRED', 'SESSION_EXPIRED', 'INVALID_REQUEST',
  'RESOURCE_BUSY', 'RESOURCE_LIMIT', 'NOT_CONFIGURED', 'TARGET_REJECTED', 'EVIDENCE_MISMATCH',
  'ROUND_TRIP_UNCONFIRMED'];

function doGet() {
  try {
    requireOwner_();
    return HtmlService.createHtmlOutputFromFile('Index').setTitle('CATAT-TQ-001A');
  } catch (_) {
    return HtmlService.createHtmlOutput('Access denied.');
  }
}

function getSessionContext() {
  return respond_(null, properties => ({
    version: TqFixtures.version, database_instance_id: TQ_INSTANCE,
    short_expiry: properties.getProperty('TQ_SHORT_EXPIRY') === 'true',
  }));
}

function openSession() {
  return respond_(null, properties => {
    const key = properties.getProperty('TQ_HMAC_KEY');
    if (!TQ_TOKEN.test(key || '')) throw new Error('NOT_CONFIGURED');

    const now = Date.now();
    const limits = sessionLimits_(properties);
    let active = 0;
    for (const [name, value] of Object.entries(properties.getProperties())) {
      if (!name.startsWith(TQ_SESSION_PREFIX)) continue;
      if (sessionActive_(JSON.parse(value), now)) active++;
      else properties.deleteProperty(name);
    }
    if (active >= 8) throw new Error('RESOURCE_LIMIT');

    // Unpredictability comes from the securely provisioned HMAC key.
    // The UUID supplies a fresh message and is only used for uniqueness.
    const seed = TqFixtures.version + ':' + Utilities.getUuid();
    const token = hex_(Utilities.computeHmacSha256Signature(seed, key));
    const propertyName = sessionProperty_(token);
    if (properties.getProperty(propertyName) !== null) throw new Error('RESOURCE_BUSY');
    const session = JSON.stringify({ absoluteUntil: now + limits.absolute, idleUntil: now + limits.idle });
    properties.setProperty(propertyName, session);
    if (properties.getProperty(propertyName) !== session) throw new Error('RESOURCE_BUSY');
    return { session_token: token };
  });
}

function closeSession(token) {
  return respond_(null, properties => {
    const key = sessionProperty_(token);
    properties.deleteProperty(key);
    if (properties.getProperty(key) !== null) throw new Error('RESOURCE_BUSY');
    return { revoked: true };
  });
}

function dispatch(request) {
  const requestId = request && typeof request.request_id === 'string' &&
    TQ_REQUEST_ID.test(request.request_id) ? request.request_id : null;
  return respond_(requestId, properties => {
    if (requestId === null || !keysAre_(request, [
      'api_version', 'request_id', 'operation', 'session_token', 'database_instance_id', 'payload',
    ]) || request.api_version !== '1.0.0' || !TQ_OPERATIONS.includes(request.operation)) {
      throw new Error('INVALID_REQUEST');
    }
    const session = requireSession_(properties, request.session_token);
    if (request.database_instance_id !== TQ_INSTANCE) throw new Error('TARGET_REJECTED');
    if (request.operation === 'fixture.roundTrip') {
      if (!keysAre_(request.payload, ['values']) ||
          !Array.isArray(request.payload.values) ||
          request.payload.values.length !== TqFixtures.wire.length ||
          TqFixtures.wire.some((value, index) => request.payload.values[index] !== value)) {
        throw new Error('INVALID_REQUEST');
      }
    } else if (!keysAre_(request.payload, [])) {
      throw new Error('INVALID_REQUEST');
    }

    const now = Date.now();
    if (!sessionActive_(session, now)) throw new Error('SESSION_EXPIRED');
    session.idleUntil = Math.min(session.absoluteUntil, now + sessionLimits_(properties).idle);
    properties.setProperty(sessionProperty_(request.session_token), JSON.stringify(session));

    if (request.operation === 'echo') return { echo: TqFixtures.version };
    if (request.operation === 'numeric.probe') return numericProbe_();
    return { values: fixtureRoundTrip_(properties, request.payload.values) };
  });
}

function requireOwner_() {
  const properties = PropertiesService.getScriptProperties();
  const expected = properties.getProperty('TQ_OWNER_EMAIL');
  const caller = Session.getActiveUser().getEmail();
  if (!expected || !caller || caller !== expected) throw new Error('FORBIDDEN');
  return properties;
}

function respond_(requestId, action) {
  let lock;
  let acquired = false;
  try {
    const properties = requireOwner_();
    lock = LockService.getScriptLock();
    acquired = lock.tryLock(5000);
    if (!acquired) throw new Error('RESOURCE_BUSY');
    return { api_version: '1.0.0', request_id: requestId, status: 'OK',
      data: action(properties), error: null };
  } catch (error) {
    const code = TQ_ERRORS.includes(error && error.message) ? error.message : 'UNAVAILABLE';
    const status = ['ROUND_TRIP_UNCONFIRMED', 'EVIDENCE_MISMATCH'].includes(code) ? 'UNCERTAIN' : 'REJECTED';
    return { api_version: '1.0.0', request_id: requestId, status, data: null, error: { code } };
  } finally {
    if (acquired) lock.releaseLock();
  }
}

function keysAre_(value, keys) {
  return !!value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length &&
    keys.every(key => Object.prototype.hasOwnProperty.call(value, key));
}

function sessionLimits_(properties) {
  return properties.getProperty('TQ_SHORT_EXPIRY') === 'true' ? TQ_SHORT_EXPIRY : TQ_DEFAULT_EXPIRY;
}

function sessionProperty_(token) {
  if (typeof token !== 'string' || !TQ_TOKEN.test(token)) throw new Error('AUTH_REQUIRED');
  return TQ_SESSION_PREFIX + hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token));
}

function sessionActive_(session, now) {
  return !!session && Number.isSafeInteger(session.absoluteUntil) &&
    Number.isSafeInteger(session.idleUntil) && now < session.absoluteUntil && now < session.idleUntil;
}

function requireSession_(properties, token) {
  const stored = properties.getProperty(sessionProperty_(token));
  if (stored === null) throw new Error('AUTH_REQUIRED');
  const session = JSON.parse(stored);
  if (!sessionActive_(session, Date.now())) throw new Error('SESSION_EXPIRED');
  return session;
}

function hex_(bytes) {
  return Array.from(bytes, byte => (byte & 255).toString(16).padStart(2, '0')).join('');
}

function numericProbe_() {
  const result = TqFixtures.vectors.map(([id, q, vector]) => {
    const actual = vector.run(TqNumeric);
    return { id, q, actual, matched: JSON.stringify(actual) === JSON.stringify(vector.expected) };
  });
  return { version: TqFixtures.version, result };
}

function inspectScratchTarget_(properties, range) {
  const scratchId = properties.getProperty('TQ_SCRATCH_ID');
  const nonce = properties.getProperty('TQ_SCRATCH_NONCE');
  if (!scratchId || !/^[a-zA-Z0-9_-]{16,}$/.test(scratchId) ||
      !nonce || !/^[a-f0-9]{32}$/.test(nonce)) throw new Error('NOT_CONFIGURED');
  const snapshot = Sheets.Spreadsheets.get(scratchId, {
    ranges: [range],
    fields: 'spreadsheetId,properties(title,timeZone),sheets(properties(sheetId,title),data(rowData(values(userEnteredValue))))',
  });
  const [sheet] = snapshot.sheets || [];
  const [grid] = sheet?.data || [];
  const rows = grid?.rowData || [];
  const marker = rows[0]?.values?.[0]?.userEnteredValue;
  if (snapshot.spreadsheetId !== scratchId || snapshot.properties?.title !== 'CATAT-TQ-001A-' + nonce ||
      snapshot.properties?.timeZone !== 'Asia/Makassar' || sheet?.properties?.title !== 'fixture' ||
      !Number.isSafeInteger(sheet.properties.sheetId) ||
      !keysAre_(marker, ['stringValue']) || marker.stringValue !== 'SYNTHETIC-ONLY:' + nonce) {
    throw new Error('TARGET_REJECTED');
  }
  return { scratchId, sheetId: sheet.properties.sheetId, rows };
}

// Safe read-only editor check. Run the interactive verification from the project editor.
function verifyScratchTarget_() {
  inspectScratchTarget_(requireOwner_(), 'fixture!A1');
  return 'SCRATCH_MARKER_VERIFIED';
}

function fixtureRoundTrip_(properties, values) {
  if (properties.getProperty('TQ_ENABLE_SHEETS') !== 'true') throw new Error('NOT_CONFIGURED');
  const target = inspectScratchTarget_(properties, 'fixture!A1');
  const range = { sheetId: target.sheetId, startRowIndex: 1, endRowIndex: 2,
    startColumnIndex: 0, endColumnIndex: values.length };
  const cells = values.map(value => value === null ? {} : { userEnteredValue: { stringValue: value } });
  let readback;
  try {
    Sheets.Spreadsheets.batchUpdate({
      requests: [{ updateCells: { range, rows: [{ values: cells }], fields: 'userEnteredValue' } }],
    }, target.scratchId);
    readback = inspectScratchTarget_(properties, 'fixture!A1:I2');
  } catch (_) {
    throw new Error('ROUND_TRIP_UNCONFIRMED');
  }
  const row = readback.rows[1]?.values || [];
  return values.map((expected, index) => {
    const entered = row[index]?.userEnteredValue;
    if (expected === null && entered == null) return null;
    if (!keysAre_(entered, ['stringValue']) || entered.stringValue !== expected) {
      throw new Error('EVIDENCE_MISMATCH');
    }
    return entered.stringValue;
  });
}
