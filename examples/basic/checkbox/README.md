# Checkbox

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Check **Toggle me** and uncheck it. The text goes from `off` to `ON` and back to
`off`.

## Follow the stream

Start in [`src/main.js`](src/main.js). The change handler reads
`ev.target.checked`. The checkbox value alone would not tell you which way it
moved. The initial `false` takes the same path through the view as a later
uncheck.

[All examples](../../README.md)
