# Pythagorean Comma Tuning Trap

**Question:** Why can’t a piano have pure 3:2 fifths AND pure 2:1 octaves at the same time?

> Exact logarithmic cents math comparing 12 stacked pure fifths (3/2)^12 = 129.75 vs. 7 pure octaves 2^7 = 128 (+23.46 cents overshoot!).

Part of the open-calculation Tier 3 series (`#383`, `Language, music, games & mind`). Parent scaffold: `TeraSurSync`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/just-intonation-pythagorean-comma-drift/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Ignores piano string stiffness inharmonicity (octave stretch).

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
