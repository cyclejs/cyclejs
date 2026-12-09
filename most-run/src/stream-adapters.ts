import xs, {Stream} from 'xstream';
import {newStream, run} from '@most/core';
import {newDefaultScheduler, asap} from '@most/scheduler';
import {Stream as MostStream, ScheduledTask} from '@most/types';

// Completion can happen before subscribe()/run() returns its resource.
class Scope {
  public active = true;
  private cleanup: (() => void) | undefined;

  public attach(cleanup: () => void): void {
    if (this.active) {
      this.cleanup = cleanup;
    } else {
      cleanup();
    }
  }

  public dispose(): void {
    if (!this.active) {
      return;
    }
    this.active = false;
    const cleanup = this.cleanup;
    this.cleanup = undefined;
    if (cleanup) {
      cleanup();
    }
  }
}

export function fromXstream<T>(stream: Stream<T>): MostStream<T> {
  return newStream<T>((sink, scheduler) => {
    const scope = new Scope();
    let scheduled: ScheduledTask | undefined;
    let queue: Array<(time: number) => void> = [];
    const enqueue = (deliver: (time: number) => void): void => {
      if (!scope.active) {
        return;
      }
      queue.push(deliver);
      if (scheduled) {
        return;
      }
      let enabled = true;
      scheduled = asap(
        {
          run(time: number): void {
            scheduled = undefined;
            const batch = queue;
            queue = [];
            for (const event of batch) {
              if (!scope.active || !enabled) {
                break;
              }
              event(time);
            }
          },
          error(time: number, error: Error): void {
            if (scope.active && enabled) {
              try {
                sink.error(time, error);
              } finally {
                scope.dispose();
              }
            }
          },
          dispose(): void {
            enabled = false;
          },
        },
        scheduler
      );
    };
    const subscription = stream.subscribe({
      next(value: T): void {
        enqueue(time => sink.event(time, value));
      },
      error(error: Error): void {
        enqueue(time => {
          try {
            sink.error(time, error);
          } finally {
            scope.dispose();
          }
        });
      },
      complete(): void {
        enqueue(time => {
          try {
            sink.end(time);
          } finally {
            scope.dispose();
          }
        });
      },
    });
    scope.attach(() => {
      subscription.unsubscribe();
      if (scheduled) {
        scheduled.dispose();
      }
      queue = [];
    });
    return {dispose: () => scope.dispose()};
  });
}

export function toXstream<T>(stream: MostStream<T>): Stream<T> {
  let current: Scope | undefined;
  return xs.create<T>({
    start(listener): void {
      const scope = new Scope();
      current = scope;
      try {
        const disposable = run<T>(
          {
            event(_time, value): void {
              if (scope.active) {
                listener.next(value);
              }
            },
            error(_time, error): void {
              if (scope.active) {
                try {
                  listener.error(error);
                } finally {
                  scope.dispose();
                }
              }
            },
            end(): void {
              if (scope.active) {
                try {
                  listener.complete();
                } finally {
                  scope.dispose();
                }
              }
            },
          },
          newDefaultScheduler(),
          stream
        );
        scope.attach(() => disposable.dispose());
      } catch (error) {
        if (!scope.active) {
          throw error;
        }
        try {
          listener.error(error);
        } finally {
          scope.dispose();
        }
      }
    },
    stop(): void {
      const scope = current;
      current = undefined;
      if (scope) {
        scope.dispose();
      }
    },
  });
}
