const { mkdirSync, writeFileSync } = require('node:fs');
const { dirname } = require('node:path');

const entry = 'Bitcoin will reach $44,700 tomorrow. Dip buyers defend the $41,034 low after the -17% washout, retracing about 38% of the $50,727–$41,034 range as shorts cover toward the $45,000 shelf.';
const bytes = Buffer.from(entry, 'utf8');
const sentences = entry.match(/[^.!?]+[.!?]/g) ?? [];
const forecastPrices = sentences[0]?.match(/\$\d[\d,]*/g) ?? [];
if (!entry.trim() || bytes.toString('utf8') !== entry || sentences.length !== 2 || sentences.join('').trim() !== entry || forecastPrices.length !== 1 || forecastPrices[0] !== '$44,700') {
  throw new Error('Entry must be valid UTF-8, nonblank, and contain one $44,700 forecast and one reasoning sentence.');
}
const outputPath = process.argv[2] ?? '/output/entry.txt';
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, bytes);
