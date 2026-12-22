import 'symbol-observable'; //tslint:disable-line
import * as assert from 'assert';
import {Observable, of} from 'rxjs';
import {mergeAll, mergeMap, catchError} from 'rxjs/operators';
import {setup} from '@cycle/rxjs-run';
import {HTTPSource, makeHTTPDriver} from '../src/rxjs';
import {runTests} from './browser/common';
import {globalSandbox} from './support/global';
import {startServer} from './support/server';

declare const process: any;
process.env.PORT = 5000;
startServer();
const uri = 'http://localhost:5000';
runTests(uri);

describe('HTTP Driver in Node.js', function() {
  it('should auto-execute HTTP request when without listening to response stream', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: uri + '/pet',
          method: 'POST',
          send: {name: 'Woof', species: 'Dog'},
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});
    globalSandbox.petPOSTResponse = null;
    run();

    setTimeout(function() {
      assert.notStrictEqual(globalSandbox.petPOSTResponse, null);
      assert.strictEqual(globalSandbox.petPOSTResponse, 'added Woof the Dog');
      globalSandbox.petPOSTResponse = null;
      done();
    }, 250);
  });

  it('should not auto-execute lazy request without listening to response stream', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: uri + '/pet',
          method: 'POST',
          send: {name: 'Woof', species: 'Dog'},
          lazy: true,
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});
    globalSandbox.petPOSTResponse = null;
    run();

    setTimeout(function() {
      assert.strictEqual(globalSandbox.petPOSTResponse, null);
      done();
    }, 250);
  });

  it('should execute lazy HTTP request when listening to response stream', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: uri + '/pet',
          method: 'POST',
          send: {name: 'Woof', species: 'Dog'},
          lazy: true,
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});
    globalSandbox.petPOSTResponse = null;

    sources.HTTP.select()
      .pipe(mergeAll())
      .subscribe();

    run();

    setTimeout(function() {
      assert.notStrictEqual(globalSandbox.petPOSTResponse, null);
      assert.strictEqual(globalSandbox.petPOSTResponse, 'added Woof the Dog');
      globalSandbox.petPOSTResponse = null;
      done();
    }, 250);
  });

  it('should add request options object to each response', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: uri + '/pet',
          method: 'POST',
          send: {name: 'Woof', species: 'Dog'},
          _id: 'petRequest',
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});

    sources.HTTP.select()
      .pipe(mergeAll())
      .subscribe(function(r: any) {
        assert.ok(r.request);
        assert.strictEqual(r.request._id, 'petRequest');
        done();
      });

    run();
  });

  it('should handle errors when sending request to non-existent server', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: 'http://localhost:9999', // no server here
          category: 'noServerCat',
          _id: 'petRequest',
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});

    sources.HTTP.select()
      .pipe(mergeAll())
      .subscribe({
        next: function(r: any) {
          done('next() should not be called');
        },
        error: function(err: any) {
          assert.strictEqual(err.code, 'ECONNREFUSED');
          assert.strictEqual(err.port, 9999);
          done();
        },
      });

    run();
  });

  it('should terminate the response stream when an error is not caught per-response', function(done) {
    // This is the behaviour reported in issue #233: flattening the
    // response metastream with mergeAll() and letting one response
    // error propagate kills the whole stream, so no further requests
    // are ever processed.
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of(
          {
            url: uri + '/error',
            category: 'uncaught',
            _id: 'failingRequest',
          },
          {
            url: uri + '/hello',
            category: 'uncaught',
            _id: 'laterRequest',
          },
        ),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});

    sources.HTTP.select('uncaught')
      .pipe(mergeAll())
      .subscribe({
        next: function(r: any) {
          // A successful response may race in before the error, but the
          // stream must still end with the error below.
        },
        error: function(err: any) {
          assert.strictEqual(err.status, 500);
          done();
        },
        complete: function() {
          done('complete() should not be called after an uncaught error');
        },
      });

    run();
  });

  it('should recover from an error response and still process subsequent requests when errors are caught per-response', function(done) {
    // The documented fix for issue #233: catch the error on each inner
    // response stream (here with catchError) *before* flattening, so a
    // failed request becomes a regular value and the outer stream --
    // and therefore later requests -- keeps living.
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of(
          {
            url: uri + '/error',
            category: 'recovery',
            _id: 'failingRequest',
          },
          {
            url: uri + '/hello',
            category: 'recovery',
            _id: 'laterRequest',
          },
        ),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});

    const seen: Array<any> = [];

    sources.HTTP.select('recovery')
      .pipe(
        mergeMap((response$: any) =>
          response$.pipe(
            catchError((err: any) =>
              of({
                caughtError: err,
                request: err.response && err.response.request,
              }),
            ),
          ),
        ),
      )
      .subscribe({
        next: function(r: any) {
          seen.push(r);
          if (seen.length === 2) {
            const errors = seen.filter((x: any) => x.caughtError);
            const successes = seen.filter((x: any) => !x.caughtError);
            assert.strictEqual(errors.length, 1);
            assert.strictEqual(errors[0].caughtError.status, 500);
            assert.strictEqual(errors[0].request._id, 'failingRequest');
            assert.strictEqual(successes.length, 1);
            assert.strictEqual(successes[0].text, 'Hello World');
            assert.strictEqual(successes[0].request._id, 'laterRequest');
            done();
          }
        },
        error: function(err: any) {
          done(
            'outer stream should not error when errors are caught ' +
              'per-response, but got: ' +
              err,
          );
        },
      });

    run();
  });

  it('should call next() when ok is specified for an error status', function(done) {
    function main(_sources: {HTTP: HTTPSource}) {
      return {
        HTTP: of({
          url: uri + '/not-found-url',
          method: 'GET',
          ok: (res: any) => res.status === 404,
        }),
      };
    }

    const {sources, run} = setup(main, {HTTP: makeHTTPDriver()});

    sources.HTTP.select()
      .pipe(mergeAll())
      .subscribe({
        next: function(r: any) {
          assert.ok(r.request);
          assert.strictEqual(r.status, 404);
          done();
        },
        error: function(err: any) {
          done('error() should not be called');
        },
      });

    run();
  });
});
