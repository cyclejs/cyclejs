# Animation

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Click **Animate it!** once. Follow the blue square to the right, down and back
along an arc. Click again during the arc and watch the horizontal leg start over.

## Follow the stream

Start in [`src/main.js`](src/main.js). `concat` runs the two 500 ms legs and the
1600 ms return in order. Each click produces a new sequence. The outer `flatten`
switches to that sequence, so a second click need not wait for the first return
to finish.

[All examples](../../README.md)
