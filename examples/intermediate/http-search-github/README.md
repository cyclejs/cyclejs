# Repository search

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Type `cyclejs` in one burst. Pause for more than 500 ms and look for a GitHub
search request. Clear the field and pause again. No empty search is sent, so a
previous list can remain visible.

## Follow the stream

Start in [`src/main.js`](src/main.js). The debounce and length check precede the
request. `xs.merge` also sends two unrelated requests to Google. Only
`sources.HTTP.select('github')` feeds the results list. A Google request in the
Network panel is independent of a search.

Use a public search term. Results depend on GitHub’s API and rate limits. A
browser may block the unrelated HTTP requests.

[All examples](../../README.md)
