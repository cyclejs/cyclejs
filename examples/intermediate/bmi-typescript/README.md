# Typed sliders

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Set the height to 200 cm, then the weight to 80 kg. Check that the height label
stays at 200 cm while the rounded result moves from `18` to `20`.

## Follow the stream

Start in [`src/BmiCalculator.ts`](src/BmiCalculator.ts). Both inputs use the same
slider selector. The parent isolates each instance and combines their `value$`
streams for the calculation. It combines their `DOM` streams separately with the
result to render the page.

In [LabeledSlider.ts](src/LabeledSlider.ts), follow the initial property and the
parsed input events into the same remembered value stream.

[All examples](../../README.md)
