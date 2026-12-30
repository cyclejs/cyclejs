# Routing

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Click **About**, then **Contacts**, then use the browser’s Back button. Compare
the active link with `pathname` under **History object**. Both should return to
`/about`.

## Follow the stream

Start in [`src/main.js`](src/main.js). Clicks send the target’s `data-page`
through `dropRepeats()` to the hash history driver. Rendering reads
`sources.history`. That separate incoming stream lets a browser navigation change
the view without a new click on the menu.

[All examples](../../README.md)
