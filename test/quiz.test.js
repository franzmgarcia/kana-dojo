const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { shuffled, buildVocabularyQuestions } = require('../learning-utils.js');

const root = path.resolve(__dirname, '..');

function readData(file, expression) {
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${fs.readFileSync(path.join(root, file), 'utf8')};globalThis.result=${expression}`, context);
  return context.result;
}

const fixedRandom = () => 0.42;

test('el test pregunta absolutamente todo el vocabulario una vez', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[1]');
  const questions = buildVocabularyQuestions(vocabulary, fixedRandom);
  assert.equal(questions.length, vocabulary.length);
  assert.equal(new Set(questions.map(question => question.source)).size, vocabulary.length);
});

test('el test de la segunda lección también pregunta todos sus términos', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[2]');
  const questions = buildVocabularyQuestions(vocabulary, fixedRandom);
  assert.equal(questions.length, 102);
  assert.equal(new Set(questions.map(question => question.source)).size, vocabulary.length);
  questions.forEach(question => {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
  });
});

test('cada pregunta de vocabulario tiene una única respuesta válida', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[1]');
  buildVocabularyQuestions(vocabulary, fixedRandom).forEach(question => {
    assert.equal(question.options.length, 4);
    assert.ok(question.answer >= 0 && question.answer < 4);
    assert.equal(new Set(question.options).size, 4);
  });
});

test('cada respuesta correcta conserva el significado de su término de origen', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[1]');
  const meanings = new Map(vocabulary.map(word => [word.jp, word.es]));
  buildVocabularyQuestions(vocabulary, fixedRandom).forEach(question => {
    assert.equal(question.options[question.answer], meanings.get(question.source));
    assert.match(question.why, new RegExp(question.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  });
});

test('generar preguntas no modifica ni reordena el vocabulario original', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonVocabularyByLesson[1]');
  const snapshot = JSON.stringify(vocabulary);
  buildVocabularyQuestions(vocabulary, fixedRandom);
  assert.equal(JSON.stringify(vocabulary), snapshot);
});

test('shuffled devuelve una copia determinista sin modificar la entrada', () => {
  const original = ['a', 'b', 'c'];
  const result = shuffled(original, () => 0);
  assert.deepEqual(original, ['a', 'b', 'c']);
  assert.deepEqual(result, ['b', 'c', 'a']);
  assert.notEqual(result, original);
});
