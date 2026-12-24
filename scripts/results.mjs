import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ratioToCents, commaCents, tetDriftCents } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const comma = commaCents(12), pf = ratioToCents(1.5), per = tetDriftCents(1);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['system,fifth_cents,error_vs_pure_cents', `just_3_2,${pf.toFixed(3)},0.000`, `et_12,700.000,${per.toFixed(3)}`, `comma_12_fifths,8423.460,${comma.toFixed(3)}`].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Pythagorean Comma Tuning Trap', '',
  `Because **3¹² = 531,441 ≠ 2¹⁹ = 524,288**, stacking 12 pure 3:2 fifths overshoots 7 pure octaves by **+${comma.toFixed(2)} cents** (**nearly a quarter-semitone**). Modern 12-TET pianos quietly flatten every single fifth by **${per.toFixed(2)} cents** so every key sounds equally tolerable.`, '',
  '## What This Calculation Cannot Say',
  '- Indian classical tanpura/shruti systems avoid fixed frets and retune around a single tonic drone, enjoying pure just harmonics.',
  '- Piano strings also exhibit *inharmonicity*, forcing real tuners to stretch octaves slightly wider than 2:1.', ''
].join('\n'));
console.log('Wrote Pythagorean comma results');
