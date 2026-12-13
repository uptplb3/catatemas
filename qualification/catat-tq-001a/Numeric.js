const TqNumeric = (() => {
  const unsigned = /^(0|[1-9][0-9]*)$/;
  const signed = /^(0|-?[1-9][0-9]*)$/;

  function integer(text, digits, allowNegative = false) {
    if (typeof text !== 'string' || !(allowNegative ? signed : unsigned).test(text) ||
        text.replace(/^-/, '').length > digits) {
      throw new Error('INVALID_INTEGER');
    }
    return BigInt(text);
  }

  function grams(text) {
    if (typeof text !== 'string' || !/^(0|[1-9][0-9]{0,8})(?:[.,][0-9]{1,6})?$/.test(text)) {
      throw new Error('INVALID_WEIGHT');
    }
    const [whole, fraction = ''] = text.split(/[.,]/);
    const result = integer(whole, 9) * 1000000n + BigInt(fraction.padEnd(6, '0'));
    if (result === 0n) throw new Error('INVALID_WEIGHT');
    return result;
  }

  function halfUp(numerator, denominator) {
    if (denominator <= 0n) throw new Error('INVALID_DIVISOR');
    const magnitude = numerator < 0n ? -numerator : numerator;
    const quotient = magnitude / denominator;
    const rounded = quotient + (2n * (magnitude % denominator) >= denominator ? 1n : 0n);
    return numerator < 0n ? -rounded : rounded;
  }

  function product(left, right) {
    const result = left * right;
    integer(result.toString(), 128, true);
    return result;
  }

  function allocate(cost, held, sold) {
    if (held <= 0n || sold <= 0n || sold > held) throw new Error('INVALID_QUANTITY');
    if (cost === null || sold === held) return cost;
    return halfUp(product(cost, sold), held);
  }

  function businessDate(timestamp) {
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime()) || date.toISOString() !== timestamp) {
      throw new Error('INVALID_TIMESTAMP');
    }
    // Asia/Makassar is UTC+08:00 during the contemporary fixture range.
    return new Date(date.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
  }

  function replayFixture(events) {
    let weight = 0n;
    let cost = 0n;
    let realized = 0n;
    let previousKey = '';
    const ordered = [...events].sort((a, b) =>
      a.date === b.date ? a.order - b.order : a.date < b.date ? -1 : 1);

    for (const event of ordered) {
      const key = event.date + '/' + event.order;
      if (key === previousKey) throw new Error('DUPLICATE_ORDER');
      previousKey = key;
      const quantity = grams(event.grams);
      const amount = event.amount === null ? null : integer(event.amount, 15);
      if (event.kind === 'BUY' || event.kind === 'OPENING') {
        weight += quantity;
        cost = cost === null || amount === null ? null : cost + amount;
      } else if (event.kind === 'SELL' && amount !== null) {
        const allocated = allocate(cost, weight, quantity);
        weight -= quantity;
        cost = weight === 0n ? 0n : cost === null ? null : cost - allocated;
        realized = realized === null || allocated === null ? null : realized + amount - allocated;
      } else {
        throw new Error('INVALID_FIXTURE_EVENT');
      }
    }
    return [weight.toString(), cost === null ? null : cost.toString(),
      realized === null ? null : realized.toString()];
  }

  return { integer, grams, halfUp, product, allocate, businessDate, replayFixture };
})();

if (typeof module !== 'undefined') module.exports = TqNumeric;
