const assert = require('assert');
const {formatReport} = require('./telegram.js');

assert.strictEqual(
    formatReport({questions: 42, words: 3, ms: 6 * 60000}),
    '✅ Instaling: success\n42 questions, 3 new words saved, 6 min'
);
assert.strictEqual(
    formatReport({failure: {stage: 'logging in', err: new Error('timeout\nstack')}, questions: 0, words: 0, ms: 5000}),
    '❌ Instaling: failure\nFailed while logging in: timeout\n0 questions, 1 min'
);
assert.ok(formatReport({failure: {stage: 'x', err: new Error('a'.repeat(9999))}, questions: 0, words: 0, ms: 0}).length < 4096);
assert.ok(formatReport({failure: {stage: 'x', err: undefined}, questions: 0, words: 0, ms: 0}).includes('undefined'));
console.log('ok');
