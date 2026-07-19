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
  assert.equal(vocabulary.length, 63);
  assert.equal(new Set(vocabulary.map(word => word.jp)).size, vocabulary.length);
  vocabulary.forEach(word => {
    assert.ok(word.jp);
    assert.ok(word.reading);
    assert.ok(word.es);
  });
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

test('los grupos numéricos solo referencian números existentes', () => {
  const numbers = readData('numbers-data.js', 'japaneseNumbers');
  const values = new Set(numbers.map(number => number.value));
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 50, 100, 1000, 10000].forEach(value =>
    assert.ok(values.has(value), `falta el número ${value}`)
  );
  assert.equal(values.size, numbers.length);
});
