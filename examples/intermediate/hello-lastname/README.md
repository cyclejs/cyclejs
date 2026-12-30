# First and last names

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

Enter `Ada` and `Li`. The heading still says `Hello`. Append `n` to see
`Hello LIN, Ada`, then delete it to clear the formatted name.

## Follow the stream

Start in [`src/index.ts`](src/index.ts). `rawFullName$` supplies two branches.
One formats valid pairs. The other emits an empty string when the first name is
missing or the last name is shorter than three characters. Dropping invalid pairs
alone would leave the previous name visible.

[All examples](../../README.md)
