# Elapsed seconds in JSX

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Watch the first three values after a reload. Expect `Seconds elapsed 0`, then `1`
and `2` at roughly one-second intervals.

## Follow the stream

Start in [`src/main.js`](src/main.js). `periodic(1000)` first emits zero after a
delay. Adding one to each tick leaves room for `startWith(0)` to show zero
immediately. The count measures ticks, so a throttled tab can fall behind wall
time.

[All examples](../../README.md)
