const { safetyScore } = require('./app.js');
const bad = safetyScore({ url: 'http://fake.example', seed: 'yes', official: 'no', amount: 500 });
const good = safetyScore({ url: 'https://example.com/mint', seed: 'no', official: 'yes', amount: 20 });
if (bad.score >= 30) throw new Error('bad score too high');
if (good.score !== 100) throw new Error('good score should be 100');
console.log('SafeStart tests passed', { bad: bad.score, good: good.score });
