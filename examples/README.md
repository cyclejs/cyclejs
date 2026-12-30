# Cycle.js Examples

Browse and learn from examples of small Cycle.js apps using Core, DOM Driver, HTML Driver, HTTP Driver, JSONP Driver, and others.

## Usage

1.  Open the directory of an example in your terminal.
2.  Type `npm start`
3.  Open the `index.html` of that example in your browser, with the full path, e.g. `file:///Users/myself/cycle-examples/jsx-seconds-elapsed/index.html`

## Study guide

Start with the examples under the basic folder in this order:

1. hello-world
2. checkbox
3. counter
4. http-random-user
5. bmi-naive

This will get you introduced to one main concept with each example. Make sure
to reach for each example's README file for more context.

## Find an example by behavior

Each guide pairs a short browser check with the code that explains the result.
The isomorphic example uses a server instead of a local HTML file. These
examples use different generations of Cycle.js and its dependencies. Check
the package in each directory before comparing APIs across examples.

| Example | What to look for |
| --- | --- |
| [Hello world](basic/hello-world/README.md) | Seed the first render |
| [Checkbox](basic/checkbox/README.md) | Read a boolean from a change event |
| [Counter](basic/counter/README.md) | Turn two event streams into one running total |
| [Random user](basic/http-random-user/README.md) | Trace a request by category |
| [BMI with two inputs](basic/bmi-naive/README.md) | Combine the latest values |
| [Elapsed seconds in JSX](basic/jsx-seconds-elapsed/README.md) | Render ticks from a time source |
| [First and last names](intermediate/hello-lastname/README.md) | Clear a previously valid result |
| [Typed sliders](intermediate/bmi-typescript/README.md) | Separate a child’s value from its view |
| [Animation](intermediate/animation/README.md) | Sequence motion and restart it on demand |
| [Repository search](intermediate/http-search-github/README.md) | Distinguish debouncing from response selection |
| [Elapsed seconds in TSX](intermediate/tsx-seconds-elapsed/README.md) | Compare a typed sink with JSX |
| [Animated letters](advanced/animated-letters/README.md) | Turn a change in membership into frames |
| [Autocomplete](advanced/autocomplete-search/README.md) | Separate highlighting from committing a choice |
| [Nested sliders](advanced/bmi-nested/README.md) | Trace a calculation through two child components |
| [Chart driver](advanced/custom-driver/README.md) | Observe what happens in an idle interval |
| [Isomorphic rendering](advanced/isomorphic/README.md) | Trace the same route on the server and client |
| [Dynamic lists](advanced/many/README.md) | Keep edits local when removing a sibling |
| [Nested folders](advanced/nested-folders/README.md) | Remove one branch from a recursive collection |
| [Routing](advanced/routing-view/README.md) | Compare a navigation intent with the current route |
