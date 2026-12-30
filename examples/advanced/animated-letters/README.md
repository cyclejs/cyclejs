# Animated letters

Run `npm start` in this directory. When the bundle is ready, open
[`index.html`](index.html) in a browser.

## Try it

With the page focused, tap the physical B key once, let the animation settle,
then tap it again. `B` joins the initial `A` and then leaves. Holding a key can
cause repeated toggles.

## Follow the stream

Start in [`src/main.js`](src/main.js). The model folds key codes into a sorted
list. `pairwise` supplies the old and new lists together. Their differences tell
the animation which letters entered or left, and the time driver expands each
change into frames.

[All examples](../../README.md)
