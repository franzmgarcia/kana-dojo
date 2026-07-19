const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

test('el HTML no contiene IDs duplicados', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test('los scripts de datos y utilidades cargan antes que la aplicación', () => {
  const order = ['numbers-data.js', 'lesson-vocabulary.js', 'lesson-data.js', 'learning-utils.js', 'app.js'];
  const positions = order.map(file => html.indexOf(`src="${file}"`));
  positions.forEach(position => assert.ok(position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test('la interfaz conserva los controles del vocabulario completo', () => {
  ['toggle-vocabulary', 'vocabulary-search', 'study-all-vocabulary', 'lesson-vocab-quiz'].forEach(id =>
    assert.match(html, new RegExp(`id="${id}"`))
  );
});

test('existen protecciones específicas para iPhone', () => {
  assert.match(css, /@media\(max-width:520px\)/);
  assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.vocabulary-tools input,\.vocabulary-tools button\{[^}]*font-size:16px/);
  assert.match(css, /@media\(max-width:360px\)/);
});
