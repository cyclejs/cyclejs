import * as assert from 'assert';
import {attributesModule, init} from 'snabbdom';
import {createTagFunction, slot, span, div} from '../../src/index';

describe('custom element helpers', function() {
  it('projects named and default light DOM children into real slots', function() {
    if (!Element.prototype.attachShadow) {
      this.skip();
      return;
    }
    const patch = init([attributesModule]);
    const mount = document.createElement('div');
    document.body.appendChild(mount);
    const panel = createTagFunction('cycle-test-panel');
    const root = patch(mount, panel('.example', [
      span({attrs: {slot: 'caption'}}, 'A caption'),
      span('Some content'),
    ])).elm as HTMLElement;
    try {
      assert.strictEqual(root.localName, 'cycle-test-panel');
      assert.strictEqual(root.className, 'example');
      const shadow = root.attachShadow({mode: 'open'});
      const target = document.createElement('section');
      shadow.appendChild(target);
      patch(target, div([
        slot({attrs: {name: 'caption'}}, 'Fallback caption'),
        slot(),
      ]));
      const slots = shadow.querySelectorAll('slot');
      assert.deepEqual(slots[0].assignedNodes(), [root.childNodes[0]]);
      assert.deepEqual(slots[1].assignedNodes(), [root.childNodes[1]]);
      root.removeChild(root.firstChild!);
      assert.strictEqual(slots[0].assignedNodes().length, 0);
      assert.strictEqual(slots[0].textContent, 'Fallback caption');
    } finally {
      document.body.removeChild(root);
    }
  });
});
