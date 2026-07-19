(function exposeLearningUtils(root) {
  function shuffled(items, random = Math.random) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const target = Math.floor(random() * (index + 1));
      [copy[index], copy[target]] = [copy[target], copy[index]];
    }
    return copy;
  }

  function buildVocabularyQuestions(vocabulary, random = Math.random) {
    return shuffled(vocabulary, random).map(word => {
      const distractors = shuffled(
        vocabulary.filter(item => item !== word && item.es !== word.es),
        random
      ).slice(0, 3);
      const choices = shuffled([word, ...distractors], random);
      return {
        topic: 'VOCABULARIO',
        source: word.jp,
        prompt: `¿Qué significa ${word.jp} (${word.reading})?`,
        options: choices.map(item => item.es),
        answer: choices.indexOf(word),
        why: `${word.jp} (${word.reading}) significa «${word.es}».`
      };
    });
  }

  function buildNumberQuestions(numbers, limit = 10, random = Math.random) {
    const pool = numbers.filter(number => number.value <= 1000);
    return shuffled(pool, random).slice(0, limit).map((number, index) => {
      const askKana = index % 2 === 0;
      const distractors = shuffled(pool.filter(item => item.value !== number.value), random).slice(0, 3);
      const choices = shuffled([number, ...distractors], random);
      return {
        source: number.value,
        prompt: askKana ? `¿Qué número es ${number.kana}?` : `¿Cómo se dice ${number.value.toLocaleString('es-ES')}?`,
        options: choices.map(item => askKana ? item.value.toLocaleString('es-ES') : item.kana),
        answer: choices.indexOf(number),
        why: `${number.value.toLocaleString('es-ES')} se dice ${number.kana} (${number.romaji}).`
      };
    });
  }

  const api = { shuffled, buildVocabularyQuestions, buildNumberQuestions };
  root.LearningUtils = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
