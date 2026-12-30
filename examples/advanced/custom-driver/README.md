# Chart driver

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Click once, wait more than two seconds, then click once more. Look for two
nonempty intervals in the chart history. The quiet interval does not add a zero
between them.

## Follow the stream

Start in [`src/main.js`](src/main.js). A one-second timer sends zero into the
first fold to reset the counter. The filter removes that zero before the history
fold. A count of one starts a new entry and subsequent clicks within the interval
update it.

Follow the chart data into [chart-driver.js](src/chart-driver.js). The first
emission creates the chart instance and the driver handles updates.

[All examples](../../README.md)
