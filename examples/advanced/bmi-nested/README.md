# Nested sliders

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

With the initial height of 170 cm, change the weight from 70 to 80 kg. Expect
`BMI is 28`. Set the height to 200 cm and expect `BMI is 20`.

## Follow the stream

Start in [`src/BmiCalculator.js`](src/BmiCalculator.js). Read the two calls to
`LabeledSlider` side by side. Each receives different properties. The model
consumes each child’s `value` stream, while the view embeds both child trees. The
calculation never queries a slider element.

Compare the [single-function version](../../basic/bmi-naive/README.md) to see
which input handling moved into [LabeledSlider.js](src/LabeledSlider.js).

[All examples](../../README.md)
