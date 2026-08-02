const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { buildVocabularyQuestions } = require('../learning-utils.js');

const root = path.resolve(__dirname, '..');

function readData(file, expression) {
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${fs.readFileSync(path.join(root, file), 'utf8')};globalThis.result=${expression}`, context);
  return context.result;
}

const fixedRandom = () => 0.42;

test('el test pregunta absolutamente todo el vocabulario una vez', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonSectionVocabulary');
  const questions = buildVocabularyQuestions(vocabulary, fixedRandom);
  assert.equal(questions.length, vocabulary.length);
  assert.equal(new Set(questions.map(question => question.source)).size, vocabulary.length);
});

test('cada pregunta de vocabulario tiene una única respuesta válida', () => {
  const vocabulary = readData('lesson-vocabulary.js', 'lessonSectionVocabulary');
  buildVocabularyQuestions(vocabulary, fixedRandom).forEach(question => {
    assert.equal(question.options.length, 4);
    assert.ok(question.answer >= 0 && question.answer < 4);
    assert.equal(new Set(question.options).size, 4);
  });
});
