const TqFixtures = (() => {
  const version = 'catat-tq-001a-v1';
  const wire = Object.freeze([
    '9007199254740993', '1', '-4', null, '0', '2026-12-13', '2026-12-12T16:30:00.000Z',
    '=1+1', '0007',
  ]);
  const buy = { kind: 'BUY', date: '2026-12-13', order: 1, grams: '5', amount: '12000000' };
  const sale = { kind: 'SELL', date: '2026-12-13', order: 2, grams: '5', amount: '13000000' };
  const opening = { kind: 'OPENING', date: '2026-12-12', order: 1, grams: '5', amount: '10000000' };
  const unknown = { ...opening, amount: null };
  const cleared = { ...sale, order: 1 };
  const rebuy = { ...buy, order: 2 };
  const operator = (expected, run) => ({ expected, run });
  const vectors = [
    ['exact-sum', 'NUM-Q01', operator('300000', n => String(n.grams('0.1') + n.grams('0,2')))],
    ['one-microgram', 'NUM-Q02', operator('1', n => String(n.grams('0,000001')))],
    ['six-decimal-parity', 'NUM-Q02', operator(['12345', '12345'],
      n => ['0,012345', '0.012345'].map(input => String(n.grams(input))))],
    ['invalid-weights', 'NUM-Q02', operator(Array(7).fill('INVALID_WEIGHT'),
      n => ['0.0000001', '1,000.5', '1e3', '01', '0', '-1', ' 1'].map(input => reject(() => n.grams(input))))],
    ['invalid-canonical-integers', 'NUM-Q02', operator(Array(8).fill('INVALID_INTEGER'),
      n => [1, '01', '-0', '+1', '1e2', '1.5', '1,000', null].map(input => reject(() => n.integer(input, 15, true))))],
    ['numeric-boundaries', 'NUM-Q01', operator([
      '999999999999999', 'INVALID_INTEGER', '9'.repeat(30), 'INVALID_INTEGER',
    ], n => [String(n.integer('9'.repeat(15), 15)), reject(() => n.integer('9'.repeat(16), 15)),
      String(n.integer('9'.repeat(30), 30)), reject(() => n.integer('9'.repeat(31), 30))])],
    ['large-product', 'NUM-Q04', operator('9007199254740993',
      n => String(n.product(BigInt("3"), BigInt("3002399751580331"))))],
    ['intermediate-boundary', 'NUM-Q04', operator(['1' + '0'.repeat(127), 'INVALID_INTEGER'],
      n => [String(n.product(BigInt("10") ** BigInt("63"), BigInt("10") ** BigInt("64"))), reject(() => n.product(BigInt("10") ** BigInt("64"), BigInt("10") ** BigInt("64")))])],
    ['rounding-ties', 'NUM-Q05', operator(['3', '-3', '2', '5'],
      n => [n.halfUp(BigInt("5"), BigInt("2")), n.halfUp(-BigInt("5"), BigInt("2")), n.halfUp(BigInt("24"), BigInt("10")), n.halfUp(BigInt("48"), BigInt("10"))].map(String))],
    ['physical-residual', 'NUM-Q05', operator(['2333333', '2333334', '2333333', '0'], n => {
      let cost = BigInt("7000000");
      const allocations = [BigInt("3"), BigInt("2"), BigInt("1")].map(held => {
        const value = n.allocate(cost, held, BigInt("1"));
        cost -= value;
        return String(value);
      });
      return [...allocations, String(cost)];
    })],
    ['same-lot-aggregate', 'NUM-Q05', operator('4666667', n => String(n.allocate(BigInt("7000000"), BigInt("3"), BigInt("2"))))],
    ['digital-mwa-and-depletion', 'NUM-Q05', operator(['4200000', '6300000'],
      n => [n.allocate(BigInt("10500000"), BigInt("5000000"), BigInt("2000000")),
        n.allocate(BigInt("6300000"), BigInt("3000000"), BigInt("3000000"))].map(String))],
    ['wita-cutover', 'AQ-06 API-Q03 NUM-Q03', operator(['2026-12-13', '2026-12-12', 'INVALID_TIMESTAMP'],
      n => [n.businessDate(wire[6]), n.businessDate('2026-12-12T15:59:59.999Z'),
        reject(() => n.businessDate('2026-02-30T12:00:00.000Z'))])],
    ['canonical-json', 'AQ-06 API-Q03 NUM-Q03', operator(wire, () => JSON.parse(JSON.stringify(wire)))],
    ['effective-order-and-repeatability', 'NUM-Q06', operator([
      ['5000000', '11000000', '2000000'], ['5000000', '11000000', '2000000'],
      ['5000000', '12000000', '3000000'], 'DUPLICATE_ORDER',
    ], n => [n.replayFixture([opening, buy, sale]), n.replayFixture([sale, opening, buy]),
      n.replayFixture([opening, cleared, rebuy]), reject(() => n.replayFixture([opening, buy, { ...sale, order: 1 }]))])],
    ['unknown-zero-and-signed', 'NUM-Q05 NUM-Q06', operator([
      ['5000000', null, '0'], ['5000000', '0', '0'], ['0', '0', null],
      ['5000000', '12000000', null], ['0', '0', '-4000000'],
    ], n => [n.replayFixture([unknown]), n.replayFixture([{ ...opening, amount: '0' }]),
      n.replayFixture([unknown, cleared]), n.replayFixture([unknown, cleared, rebuy]),
      n.replayFixture([opening, { ...sale, amount: '6000000' }])])],
  ];

  function reject(run) {
    try {
      run();
    } catch (error) {
      return error.message;
    }
    return 'ACCEPTED';
  }

  return { version, wire, vectors };
})();

if (typeof module !== 'undefined') module.exports = TqFixtures;
