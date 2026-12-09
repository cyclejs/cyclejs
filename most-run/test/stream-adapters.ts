// tslint:disable-next-line
import 'mocha';
import * as assert from 'assert';
import xs from 'xstream';
import {newStream, run as runMost, now, map, take} from '@most/core';
import {newDefaultScheduler} from '@most/scheduler';
import {Sink, Stream as MostStream} from '@most/types';
import {fromXstream, toXstream} from '../src/stream-adapters';
import {setup} from '../src/index';

describe('scheduler stream adapters', function() {
  it('forwards source values and completion and disposes a synchronous source once', function(done) {
    let stops = 0;
    const values: Array<number> = [];
    let ends = 0;
    const source = xs.create<number>({
      start(listener) {
        listener.next(4);
        listener.complete();
      },
      stop() {
        stops++;
      },
    });
    const resource = runMost(
      {
        event(_time, value: number) {
          values.push(value);
        },
        error(_time, error) {
          throw error;
        },
        end() {
          ends++;
          resource.dispose();
          resource.dispose();
          assert.deepStrictEqual(values, [4]);
          assert.strictEqual(ends, 1);
          assert.strictEqual(stops, 1);
          done();
        },
      },
      newDefaultScheduler(),
      fromXstream(source)
    );
  });

  it('forwards synchronous source errors', function(done) {
    const expected = new Error('source failure');
    const source = xs.create<number>({
      start(listener) {
        listener.error(expected);
      },
      stop() {},
    });
    runMost(
      {
        event() {
          assert.fail('unexpected value');
        },
        error(_time, error) {
          assert.strictEqual(error, expected);
          done();
        },
        end() {
          assert.fail('unexpected completion');
        },
      },
      newDefaultScheduler(),
      fromXstream(source)
    );
  });

  it('cancels queued source notifications before delivery', function(done) {
    let notifications = 0;
    const resource = runMost(
      {
        event() {
          notifications++;
        },
        error() {
          notifications++;
        },
        end() {
          notifications++;
        },
      },
      newDefaultScheduler(),
      fromXstream(xs.of(1))
    );
    resource.dispose();
    setTimeout(() => {
      assert.strictEqual(notifications, 0);
      done();
    }, 20);
  });

  it('disposes a sink resource returned after synchronous completion', function() {
    let disposals = 0;
    let completed = 0;
    const adapted = toXstream(
      newStream<number>((sink, scheduler) => {
        sink.end(scheduler.currentTime());
        return {
          dispose() {
            disposals++;
          },
        };
      })
    );
    const subscription = adapted.subscribe({
      complete() {
        completed++;
      },
    });
    subscription.unsubscribe();
    assert.strictEqual(completed, 1);
    assert.strictEqual(disposals, 1);
  });

  it('disposes a sink resource returned after synchronous error and ignores late events', function() {
    const expected = new Error('sink failure');
    let disposals = 0;
    const errors: Array<Error> = [];
    const values: Array<number> = [];
    toXstream(
      newStream<number>((sink, scheduler) => {
        const time = scheduler.currentTime();
        sink.error(time, expected);
        sink.event(time, 99);
        return {
          dispose() {
            disposals++;
          },
        };
      })
    ).subscribe({
      next(value) {
        values.push(value);
      },
      error(error) {
        errors.push(error);
      },
    });
    assert.deepStrictEqual(errors, [expected]);
    assert.deepStrictEqual(values, []);
    assert.strictEqual(disposals, 1);
  });

  it('reports a sink that throws during startup', function() {
    const expected = new Error('startup failure');
    let received: Error | undefined;
    toXstream(
      newStream<number>(() => {
        throw expected;
      })
    ).subscribe({
      error(error) {
        received = error;
      },
    });
    assert.strictEqual(received, expected);
  });

  it('isolates restarted runs from late events and disposes each resource once', function(done) {
    const listeners: Array<Sink<number>> = [];
    const disposed: Array<number> = [];
    const adapted = toXstream(
      newStream<number>(sink => {
        const id = listeners.push(sink);
        return {
          dispose() {
            disposed.push(id);
          },
        };
      })
    );
    const first = adapted.subscribe({
      next() {
        assert.fail('first run received a late value');
      },
    });
    first.unsubscribe();
    setTimeout(() => {
      const values: Array<number> = [];
      const second = adapted.subscribe({
        next(value) {
          values.push(value);
        },
      });
      listeners[0].event(0, 1);
      listeners[1].event(0, 2);
      assert.deepStrictEqual(values, [2]);
      second.unsubscribe();
      setTimeout(() => {
        assert.deepStrictEqual(disposed, [1, 2]);
        done();
      }, 20);
    }, 20);
  });

  it('handles synchronous sink completion through the real setup/run path', function() {
    let disposals = 0;
    const original = newStream<string>((sink, scheduler) => {
      sink.end(scheduler.currentTime());
      return {
        dispose() {
          disposals++;
        },
      };
    });
    const program = setup(() => ({output: original}), {
      output: () => xs.never(),
    });
    assert.strictEqual(program.sinks.output, original);
    const dispose = program.run();
    assert.strictEqual(disposals, 1);
    dispose();
    assert.strictEqual(disposals, 1);
  });

  it('adapts xstream driver sources into curried Most operators', function(done) {
    const values: Array<number> = [];
    const program = setup(
      (sources: {output: MostStream<number>}) => ({
        output: map((value: number) => value + 1, take(1, sources.output)),
      }),
      {
        output: () => xs.of(7),
      }
    );
    const resource = runMost(
      {
        event(_time, value: number) {
          values.push(value);
        },
        error(_time, error) {
          done(error);
        },
        end() {
          assert.deepStrictEqual(values, [8]);
          resource.dispose();
          done();
        },
      },
      newDefaultScheduler(),
      program.sinks.output
    );
  });

  it('preserves observable sinks and non-stream driver source objects', function() {
    const object = {answer: 42};
    const observable = xs.never();
    const program = setup(() => ({output: observable, other: now(1)}), {
      output: () => object,
      other: () => xs.never(),
    });
    assert.strictEqual(program.sinks.output, observable);
    assert.strictEqual(program.sources.output, object);
    program.run()();
  });
});
