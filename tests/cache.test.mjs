import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('precache includes the recipes and activation only removes earlier Café caches', async () => {
  const root = new URL('../', import.meta.url);
  const version = readFileSync(new URL('VERSION', root), 'utf8').trim();
  const expected = 'home-cafe-v' + version;
  const handlers = {}, deleted = [];
  let installed;
  runInNewContext(readFileSync(new URL('sw.js', root), 'utf8'), {
    self: {
      addEventListener: (name, fn) => { handlers[name] = fn; },
      skipWaiting() {}, clients: { claim() {} }
    },
    caches: {
      async open(name) {
        assert.equal(name, expected);
        return { async addAll(paths) { installed = [...paths]; } };
      },
      async keys() { return ['home-cafe-v4-1', expected, 'terry-scanner-v7']; },
      async delete(name) { deleted.push(name); }
    }
  });
  for (const event of ['install', 'activate']) {
    let task;
    handlers[event]({ waitUntil(promise) { task = promise; } });
    assert.ok(task);
    await task;
  }
  for (const asset of ['./js/recipes.js', './js/recipes/food.js', './js/recipes/bf.js', './js/recipes/gf.js']) {
    assert.ok(installed.includes(asset), asset);
  }
  for (const path of installed) assert.ok(existsSync(new URL(path, root)), path);
  assert.deepEqual(deleted, ['home-cafe-v4-1']);
});
