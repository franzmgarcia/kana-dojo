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
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[1]');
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

test('la segunda lección contiene todo su vocabulario sin duplicados', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[2]');
  assert.equal(vocabulary.length, 102);
  assert.equal(new Set(vocabulary.map(word => word.jp)).size, vocabulary.length);
  vocabulary.forEach(word => {
    assert.ok(word.jp.trim());
    assert.ok(word.reading.trim());
    assert.ok(word.es.trim());
  });
  ['これ', 'とんかつ', 'ゆうびんきょく', 'いらっしゃいませ', 'さんびゃく', 'はっせん', 'きゅうまん', 'こくばん', 'もういちどいってください'].forEach(jp =>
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

test('los campos internos de cada concepto son utilizables por la interfaz', () => {
  const concepts = readData('lesson-data.js', 'lessonConcepts');
  const allowedLabels = new Set(['Gramática', 'Conversación', 'Números']);
  concepts.forEach(concept => {
    assert.ok(allowedLabels.has(concept.label), `etiqueta desconocida en ${concept.id}`);
    assert.equal(concept.id, concept.id.trim());
    assert.ok(concept.title.trim());
    assert.ok(concept.summary.trim());
    assert.ok(concept.pattern.trim());
    concept.examples.forEach(example => {
      assert.ok(example.jp.trim());
      assert.ok(example.es.trim());
      assert.ok(example.clue.trim());
    });
  });
});

test('el banco de conceptos contiene preguntas válidas y no repetidas', () => {
  const questions = readData('lesson-data.js', 'lessonQuestionBank');
  assert.ok(questions.length >= 20);
  assert.equal(new Set(questions.map(question => question.prompt)).size, questions.length);
  questions.forEach(question => {
    assert.ok(question.topic.trim());
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(Number.isInteger(question.answer));
    assert.ok(question.answer >= 0 && question.answer < question.options.length);
    assert.ok(question.options[question.answer].trim());
    assert.ok(question.why.trim());
  });
});
