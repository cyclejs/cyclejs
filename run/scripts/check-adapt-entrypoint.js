'use strict';
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var root = path.resolve(__dirname, '..');
var lib = path.join(root, 'lib');
var legacy = require(path.join(lib, 'adapt'));
var canonical = require(path.join(lib, 'cjs', 'adapt'));

assert.strictEqual(require(path.join(lib, 'adapt.js')), legacy);
assert.strictEqual(legacy.adapt, canonical.adapt);
assert.strictEqual(legacy.setAdapt, canonical.setAdapt);

// Follow the map just as a bundler would after extracting the package.
['adapt.js', 'cjs/adapt.js', 'es6/adapt.js'].forEach(function(file) {
  var js = path.join(lib, file);
  var match = /\/\/# sourceMappingURL=([^\r\n]+)/.exec(fs.readFileSync(js, 'utf8'));
  assert.ok(match, file + ' links to its source map');
  var mapFile = path.resolve(path.dirname(js), match[1]);
  var map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
  assert.ok(map.sources.length, file + ' maps to at least one source');
  map.sources.forEach(function(source) {
    var target = path.resolve(path.dirname(mapFile), map.sourceRoot || '', source);
    assert.ok(fs.statSync(target).isFile(), file + ' maps to ' + target);
  });
});
