import * as assert from 'assert';
import {init, attributesModule} from 'snabbdom';
import {createTagFunction, div, slot, VNode} from '../../src/index';

describe('custom element helpers', function() {
  it('creates an empty slot through the public entry point', function() {
    const node: VNode = slot();
    assert.strictEqual(node.sel, 'slot');
  });

  it('preserves selector, attributes and fallback children', function() {
    const node = slot('.news', {attrs: {name: 'news'}}, [div('fallback')]);
    assert.strictEqual(node.sel, 'slot.news');
    assert.strictEqual(node.data!.attrs!.name, 'news');
    assert.strictEqual((node.children![0] as VNode).text, 'fallback');
  });

  it('gives custom tags the built-in helper call signatures', function() {
    const custom = createTagFunction('cycle-card');
    const nodes: Array<VNode> = [
      custom(),
      custom('text'),
      custom([div()]),
      custom({attrs: {role: 'group'}}),
      custom('.active', [div()]),
      custom('#card', 'text'),
      custom('.active', {attrs: {role: 'group'}}),
      custom({attrs: {role: 'group'}}, [div()]),
      custom({attrs: {role: 'group'}}, 'text'),
      custom('.active', {attrs: {role: 'group'}}, 'text'),
      custom('.active', {attrs: {role: 'group'}}, [div()]),
    ];
    assert.strictEqual(nodes.length, 11);
    assert.strictEqual(nodes[0].sel, 'cycle-card');
    assert.strictEqual(nodes[1].text, 'text');
    assert.strictEqual(nodes[4].sel, 'cycle-card.active');
    assert.strictEqual(nodes[5].sel, 'cycle-card#card');
    assert.strictEqual(nodes[10].data!.attrs!.role, 'group');
  });

  it('does not register a custom element as a factory side effect', function() {
    createTagFunction('cycle-unregistered-497');
    assert.strictEqual(customElements.get('cycle-unregistered-497'), undefined);
  });

  it('projects named and default light DOM and exposes fallback after removal', function() {
    const host = document.createElement('cycle-projection-497');
    document.body.appendChild(host);
    try {
      const root = host.attachShadow({mode: 'open'});
      const target = document.createElement('div');
      root.appendChild(target);
      const patch = init([attributesModule]);
      patch(
        target,
        div([
          slot({attrs: {name: 'news'}}, 'No news'),
          slot('Default fallback'),
        ])
      );
      const named = document.createElement('p');
      named.slot = 'news';
      named.textContent = 'Breaking news';
      const ordinary = document.createElement('p');
      ordinary.textContent = 'Ordinary news';
      host.appendChild(named);
      host.appendChild(ordinary);
      const slots = root.querySelectorAll('slot');
      assert.deepStrictEqual(slots[0].assignedNodes(), [named]);
      assert.deepStrictEqual(slots[1].assignedNodes(), [ordinary]);
      host.removeChild(named);
      assert.strictEqual(slots[0].assignedNodes().length, 0);
      assert.strictEqual(slots[0].textContent, 'No news');
      assert.deepStrictEqual(slots[1].assignedNodes(), [ordinary]);
    } finally {
      document.body.removeChild(host);
    }
  });
});
