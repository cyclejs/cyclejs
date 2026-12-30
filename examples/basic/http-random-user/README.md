# Random user

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Open the Network panel and click **Get random user**. Look for a JSONPlaceholder
request ending in `/users/` and an ID from 1 to 10. Compare the name and email in
a successful response with the page.

## Follow the stream

Start in [`src/index.ts`](src/index.ts). Each click creates a request tagged
`users`. The HTTP source selects that category and `flatten` follows the latest
response stream. Two clicks can pick the same ID, so count requests instead of
checking whether the name changed.

This check needs the external JSONPlaceholder service.

[All examples](../../README.md)
