# Nested folders

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Use **Add Folder** twice at the root. Add a child inside the first folder, then
click **Remove me** on that first folder. Its child disappears with it. The
second folder and the root remain.

## Follow the stream

Start in [`src/Folder.js`](src/Folder.js). Each child runs `Folder` again. The
add reducer appends a child to the current folder. The remove reducer returns
`undefined` for its own slice of state. The initial root has `removable: false`,
so its view omits the removal button.

[All examples](../../README.md)
