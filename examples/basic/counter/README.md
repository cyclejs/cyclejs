# Counter

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Click **Increment** twice, then **Decrement** once. The displayed counts,
including the initial one, are `0 → 1 → 2 → 1`.

## Follow the stream

Start in [`src/main.js`](src/main.js). The two click streams contribute `+1` and
`-1` to `xs.merge`. At the last click the action is `-1`, but the value entering
the view is `1`. The accumulator in `fold` accounts for that difference.

[All examples](../../README.md)
