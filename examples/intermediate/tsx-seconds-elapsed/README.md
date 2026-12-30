# Elapsed seconds in TSX

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Reload and watch the count start at `0` and advance to `1` on the first tick.
Compare that sequence with the
[JSX example](../../basic/jsx-seconds-elapsed/README.md).

## Follow the stream

Start in [`src/index.tsx`](src/index.tsx). Trace `Time` from the `Sources` type
through `periodic(1000)` to the element stream in `Sinks`. Both examples add one
before seeding zero. The type annotations describe the boundary without changing
the tick sequence.

[All examples](../../README.md)
