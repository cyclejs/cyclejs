# BMI with two inputs

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Leave the weight at 70 kg and set the height to 200 cm. The rounded result goes
from `24` to `18`. Now move the weight to 80 kg and expect `20`.

## Follow the stream

Start in [`src/main.js`](src/main.js). Both inputs have a starting value.
`Observable.combineLatest` can therefore recalculate on the first height event,
even before any weight event. At 200 cm the denominator is 4, so the intermediate
result is `Math.round(70 / 4)`.

[All examples](../../README.md)
