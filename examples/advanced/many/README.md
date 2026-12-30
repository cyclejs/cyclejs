# Dynamic lists

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Click **Add New Item**. Edit the new item’s width and note the number beside its
slider. Remove the original red item. The edited item should retain its width
even though its position changes.

## Follow the stream

Start in [`src/List.js`](src/List.js). The list keeps an ID and the child sinks
together. A removal is routed by ID, so filtering out one item preserves the
surviving component. In [Item.js](src/Item.js), local reducers handle width and
color while `Remove` reports a separate intent.

[All examples](../../README.md)
