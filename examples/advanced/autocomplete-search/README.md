# Autocomplete search example

Equivalent to a ClojureScript example by @swannodette: http://swannodette.github.io/2013/08/17/comparative/

Run `npm run live` to use this app with hot reloading enabled: change the source
code and save the file to see near instant updates to the app, without resetting
the app's state.

## Try it

Type `London` and pause for more than 500 ms. If suggestions arrive, press the
down arrow to highlight one. Press Enter and compare the input with the
highlighted text. The menu should close.

## Follow the stream

Start in [`src/app.js`](src/app.js). The query goes to Wikipedia via JSONP.
Moving through results changes `highlighted`. Accepting a choice uses that index
to set `selected` and empties the suggestion list. The input hook copies the
selected text into the field.

This is a legacy JSONP example. If no menu appears, check the external response
before tracing keyboard events.

[All examples](../../README.md)
