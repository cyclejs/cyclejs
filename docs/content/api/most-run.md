# Run() for @most/core - [source](https://github.com/cyclejs/cyclejs/tree/master/most-run)

Cycle.js `run(main, drivers)` function for applications written with the functional Most API.

```
npm install @cycle/most-run @most/core@1.4.2 @most/scheduler
```

The legacy `most` package is no longer required. The core version is pinned to
remain compatible with this repository's TypeScript 3.2 toolchain.

## Migrating from most 1.x

Use curried operators instead of instance methods: `map(fn, stream)` replaces
`stream.map(fn)`, `take(1, stream)` replaces `stream.take(1)`, and `now(value)`
replaces `most.of(value)`. Most streams now expose `run()` rather than
Observable-style `subscribe()` or `.observe()`.

Driver sink proxies are still xstream streams. Xstream driver sources are adapted
automatically; Most streams and non-stream source objects returned by drivers
are left unchanged. `setup()` preserves the original sink objects for inspection
while adapting them internally for Cycle's runtime.

## Basic usage

```js
import run from '@cycle/most-run';

run(main, drivers);
```

## Testing usage

```js
import {setup} from '@cycle/most-run';
import {runEffects, tap} from '@most/core';
import {newDefaultScheduler} from '@most/scheduler';

const {sources, sinks, run} = setup(main, drivers);

let dispose;

runEffects(
  tap(fn, sources.DOM.select(':root').elements()),
  newDefaultScheduler()
).then(() => dispose());

dispose = run(); // start the loop
```

# API
