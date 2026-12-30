# Cycle.js Hello World example

This is a very small Cycle.js program. It just echoes anything written
in the text field.

This is good for:

- Learning the basic structure of a Cycle.js program
- Starting to think in streams
- Learning how to read events from and write HTML to the DOM Driver

## Usage

1.  Type `npm start`
2.  Open the `index.html` in your browser, with the full path,
e.g. `file:///Users/myself/cyclejs/examples/basic/hello-world/index.html`

## Try it

Type `Ada` and then clear the field. The heading goes from `Hello` to `Hello Ada`
and back to `Hello`.

## Follow the stream

Start in [`src/main.js`](src/main.js). The first render has to create the very
input that will produce later events. `startWith('')` supplies that first name
before `.myinput` can emit. Clearing the field produces the same value through a
different path.

[All examples](../../README.md)
