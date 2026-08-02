const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

test('la portada arranca solo con home activa y los tres menús plegados', () => {
  const activeScreens = [...html.matchAll(/<section id="([^"]+)" class="[^"]*\bactive\b/g)].map(match => match[1]);
  assert.deepEqual(activeScreens, ['home']);
  assert.equal((html.match(/class="main-menu" data-menu=/g) || []).length, 3);
  assert.equal((html.match(/class="menu-trigger"[^>]+aria-expanded="false"/g) || []).length, 3);
  assert.equal((html.match(/class="menu-panel" hidden/g) || []).length, 3);
});

test('cada control de menú apunta a un panel existente', () => {
  const panelIds = new Set([...html.matchAll(/id="([^"]+-menu-panel)"/g)].map(match => match[1]));
  const controls = [...html.matchAll(/class="menu-trigger"[^>]+aria-controls="([^"]+)"/g)].map(match => match[1]);
  assert.equal(controls.length, 3);
  controls.forEach(id => assert.ok(panelIds.has(id), `falta el panel ${id}`));
});

test('cada sección disponible ofrece estudiar y desafío', () => {
  ['start-lesson-vocabulary', 'start-lesson-vocabulary-quiz', 'start-lesson-2-vocabulary', 'start-lesson-2-vocabulary-quiz', 'start-lesson-grammar', 'start-lesson-grammar-quiz'].forEach(id =>
    assert.match(html, new RegExp(`id="${id}"`))
  );
});

test('kanji se comunica como contenido futuro y no activa una ruta kana incorrecta', () => {
  assert.match(html, /class="script-card coming-soon"[^>]*disabled[^>]*aria-disabled="true"/);
  assert.match(html, /Kanji[^<]*<small>漢字<\/small>/);
  assert.match(html, /PRÓXIMAMENTE/);
  assert.doesNotMatch(html, /data-script="kanji"/);
});

test('la lógica conecta cada acceso con el modo de lección correcto', () => {
  assert.match(app, /#start-lesson-vocabulary'\)\.addEventListener\('click', \(\) => startLessonStudy\('vocabulary', 1\)\)/);
  assert.match(app, /#start-lesson-2-vocabulary'\)\.addEventListener\('click', \(\) => startLessonStudy\('vocabulary', 2\)\)/);
  assert.match(app, /#start-lesson-grammar'\)\.addEventListener\('click', \(\) => startLessonStudy\('grammar', 1\)\)/);
  assert.match(app, /#start-lesson-vocabulary-quiz'\)\.addEventListener\('click', \(\) => startLessonVocabularyQuiz\(1\)\)/);
  assert.match(app, /#start-lesson-2-vocabulary-quiz'\)\.addEventListener\('click', \(\) => startLessonVocabularyQuiz\(2\)\)/);
  assert.match(app, /#start-lesson-grammar-quiz'\)\.addEventListener\('click', startLessonQuiz\)/);
});

test('el manifiesto registra las páginas fuente sin versionar los PDF privados', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'sources/manifest.json'), 'utf8'));
  assert.deepEqual(manifest.lessons['1'].vocabulary, [40, 43, 46, 47, 48, 63]);
  assert.deepEqual(manifest.lessons['2'].vocabulary, [66, 67, 75, 89]);
  const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  assert.match(gitignore, /^sources\/private\/$/m);
});

test('la antigua sección independiente de números desapareció por completo', () => {
  const combined = `${html}\n${app}\n${css}`;
  ['numbers-study', 'numbers-quiz', 'numbers-results', 'start-numbers', 'japaneseNumbers'].forEach(term =>
    assert.doesNotMatch(combined, new RegExp(term))
  );
  assert.equal(fs.existsSync(path.join(root, 'numbers-data.js')), false);
});
