# Isomorphic rendering

Run `npm start` here. Once the server and client bundle are ready, open
`http://localhost:3000/` or use the port set by `PORT`.

## Try it

Open `/about` directly and look for `Read more about us` in the initial document
response. Then use **Home** and **About**. With the client running, the links
change the view without another full document request.

## Follow the stream

Start in [`app.js`](app.js). [server.js](server.js) creates a context from the
request URL and embeds it with the page. [client.js](client.js) reads
`window.appContext`. The shared app merges that initial context with routes from
clicks, so both paths reach the same view function.

This example uses the historical `makeHTMLDriver` export from `@cycle/dom`. If
that export is missing in your setup, the server cannot render the initial page.

[All examples](../../README.md)
