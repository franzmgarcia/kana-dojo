const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

function readData(file, expression) {
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${fs.readFileSync(path.join(root, file), 'utf8')};globalThis.result=${expression}`, context);
  return context.result;
}

test('el vocabulario de la sección es completo y no tiene entradas duplicadas', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonSectionVocabulary');
  assert.equal(vocabulary.length, 146);
  assert.equal(new Set(vocabulary.map(word => word.jp)).size, vocabulary.length);
  vocabulary.forEach(word => {
    assert.ok(word.jp);
    assert.ok(word.reading);
    assert.ok(word.es);
  });
  ['おはようございます', 'ひゃく', 'だいがくせい', 'フィリピン', 'べんごし', 'じゅうにじ', 'さんじゅっぷん／さんじっぷん'].forEach(jp =>
    assert.ok(vocabulary.some(word => word.jp === jp), `falta el término ${jp}`)
  );
});

test('los ocho conceptos de la lección contienen material de estudio', () => {
  const concepts = readData('lesson-data.js', 'lessonConcepts');
  assert.equal(concepts.length, 8);
  assert.equal(new Set(concepts.map(concept => concept.id)).size, concepts.length);
  concepts.forEach(concept => {
    assert.ok(concept.explanation.length >= 2);
    assert.ok(concept.examples.length >= 3);
    assert.ok(concept.traps.length >= 2);
    assert.ok(concept.drill.prompt);
    assert.ok(concept.drill.answer);
  });
});
