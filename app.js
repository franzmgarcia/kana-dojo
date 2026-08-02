const kana = {
  hiragana: [
    ['あ','a'],['い','i'],['う','u'],['え','e'],['お','o'],['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko'],
    ['さ','sa'],['し','shi'],['す','su'],['せ','se'],['そ','so'],['た','ta'],['ち','chi'],['つ','tsu'],['て','te'],['と','to'],
    ['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no'],['は','ha'],['ひ','hi'],['ふ','fu'],['へ','he'],['ほ','ho'],
    ['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo'],['や','ya'],['ゆ','yu'],['よ','yo'],['ら','ra'],['り','ri'],
    ['る','ru'],['れ','re'],['ろ','ro'],['わ','wa'],['を','wo'],['ん','n']
  ],
  katakana: [
    ['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o'],['カ','ka'],['キ','ki'],['ク','ku'],['ケ','ke'],['コ','ko'],
    ['サ','sa'],['シ','shi'],['ス','su'],['セ','se'],['ソ','so'],['タ','ta'],['チ','chi'],['ツ','tsu'],['テ','te'],['ト','to'],
    ['ナ','na'],['ニ','ni'],['ヌ','nu'],['ネ','ne'],['ノ','no'],['ハ','ha'],['ヒ','hi'],['フ','fu'],['ヘ','he'],['ホ','ho'],
    ['マ','ma'],['ミ','mi'],['ム','mu'],['メ','me'],['モ','mo'],['ヤ','ya'],['ユ','yu'],['ヨ','yo'],['ラ','ra'],['リ','ri'],
    ['ル','ru'],['レ','re'],['ロ','ro'],['ワ','wa'],['ヲ','wo'],['ン','n']
  ]
};

const extendedKana = {
  hiragana: {
    diacritics: [
      ['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go'],['ざ','za'],['じ','ji'],['ず','zu'],['ぜ','ze'],['ぞ','zo'],
      ['だ','da'],['ぢ','ji'],['づ','zu'],['で','de'],['ど','do'],['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo'],
      ['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po']
    ],
    contracted: [
      ['きゃ','kya'],['きゅ','kyu'],['きょ','kyo'],['しゃ','sha'],['しゅ','shu'],['しょ','sho'],['ちゃ','cha'],['ちゅ','chu'],['ちょ','cho'],
      ['にゃ','nya'],['にゅ','nyu'],['にょ','nyo'],['ひゃ','hya'],['ひゅ','hyu'],['ひょ','hyo'],['みゃ','mya'],['みゅ','myu'],['みょ','myo'],
      ['りゃ','rya'],['りゅ','ryu'],['りょ','ryo'],['ぎゃ','gya'],['ぎゅ','gyu'],['ぎょ','gyo'],['じゃ','ja'],['じゅ','ju'],['じょ','jo'],
      ['びゃ','bya'],['びゅ','byu'],['びょ','byo'],['ぴゃ','pya'],['ぴゅ','pyu'],['ぴょ','pyo']
    ]
  },
  katakana: {
    diacritics: [
      ['ガ','ga'],['ギ','gi'],['グ','gu'],['ゲ','ge'],['ゴ','go'],['ザ','za'],['ジ','ji'],['ズ','zu'],['ゼ','ze'],['ゾ','zo'],
      ['ダ','da'],['ヂ','ji'],['ヅ','zu'],['デ','de'],['ド','do'],['バ','ba'],['ビ','bi'],['ブ','bu'],['ベ','be'],['ボ','bo'],
      ['パ','pa'],['ピ','pi'],['プ','pu'],['ペ','pe'],['ポ','po']
    ],
    contracted: [
      ['キャ','kya'],['キュ','kyu'],['キョ','kyo'],['シャ','sha'],['シュ','shu'],['ショ','sho'],['チャ','cha'],['チュ','chu'],['チョ','cho'],
      ['ニャ','nya'],['ニュ','nyu'],['ニョ','nyo'],['ヒャ','hya'],['ヒュ','hyu'],['ヒョ','hyo'],['ミャ','mya'],['ミュ','myu'],['ミョ','myo'],
      ['リャ','rya'],['リュ','ryu'],['リョ','ryo'],['ギャ','gya'],['ギュ','gyu'],['ギョ','gyo'],['ジャ','ja'],['ジュ','ju'],['ジョ','jo'],
      ['ビャ','bya'],['ビュ','byu'],['ビョ','byo'],['ピャ','pya'],['ピュ','pyu'],['ピョ','pyo']
    ]
  }
};

Object.keys(kana).forEach(type => {
  kana[type].push(...extendedKana[type].diacritics, ...extendedKana[type].contracted);
});

const hints = { a:'Como la “a” de «casa»', i:'Como la “i” de «isla»', u:'Como la “u” de «uno»', e:'Como la “e” de «mesa»', o:'Como la “o” de «oso»', r:'La “r” es suave, como en «cara»', fu:'Entre “fu” y una “hu” suave', shi:'Como “shi” en «sushi»', chi:'Como “chi” en «chico»', tsu:'Como “tsu”, en una sola sílaba', n:'Como la “n” de «pan»' };
const $ = (selector) => document.querySelector(selector);
let script = 'hiragana', studyIndex = 0, quizItems = [], quizIndex = 0, score = 0, lives = 3, locked = false;
const selectedKana = { hiragana: new Set(), katakana: new Set() };
const MAX_CUSTOM_KANA = 55;
let quizMode = 'all';
let japaneseVoice = null;
let lessonQuestions = [], lessonIndex = 0, lessonCorrect = 0, lessonAnswered = false, lessonQuizMode = 'concepts';
let lessonStudyMode = 'vocabulary';
let activeLesson = 1;
const exploredLesson = new Set();
let lessonFilter = 'Todos';

Object.entries(lessonVocabularyByLesson).forEach(([lesson, vocabulary]) => {
  $(`#menu-vocabulary-total-${lesson}`).textContent = vocabulary.length;
});

function currentVocabulary() {
  return lessonVocabularyByLesson[activeLesson] || [];
}

function loadJapaneseVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  japaneseVoice = voices.find(voice => voice.lang.toLowerCase() === 'ja-jp') || voices.find(voice => voice.lang.toLowerCase().startsWith('ja')) || null;
}
loadJapaneseVoice();
if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', loadJapaneseVoice);

function pronounceCurrentKana() {
  if (!('speechSynthesis' in window)) {
    $('#study-hint').textContent = 'La pronunciación no está disponible en este navegador';
    return;
  }
  const utterance = new SpeechSynthesisUtterance(kana[script][studyIndex][0]);
  utterance.lang = 'ja-JP'; utterance.rate = 0.72; utterance.pitch = 1;
  if (japaneseVoice) utterance.voice = japaneseVoice;
  speechSynthesis.cancel(); speechSynthesis.speak(utterance);
}

function show(id) {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('active', el.id === id));
  window.scrollTo({ top:0, behavior:'smooth' });
}
function scriptName() { return script === 'hiragana' ? 'HIRAGANA' : 'KATAKANA'; }
document.querySelectorAll('.script-card:not(:disabled)').forEach(card => card.addEventListener('click', () => {
  script = card.dataset.script;
  document.querySelectorAll('.script-card:not(:disabled)').forEach(c => { const selected = c === card; c.classList.toggle('selected', selected); c.setAttribute('aria-checked', selected); });
}));
document.querySelectorAll('.menu-trigger').forEach(button => button.addEventListener('click', () => {
  const currentMenu = button.closest('.main-menu');
  const willOpen = !currentMenu.classList.contains('open');
  document.querySelectorAll('.main-menu').forEach(menu => {
    const open = menu === currentMenu && willOpen;
    menu.classList.toggle('open', open);
    menu.querySelector('.menu-trigger').setAttribute('aria-expanded', open);
    menu.querySelector('.menu-chevron').textContent = open ? '↑' : '↓';
    menu.querySelector('.menu-panel').hidden = !open;
  });
}));
document.querySelectorAll('.back-button:not(#lesson-quiz-back)').forEach(button =>
  button.addEventListener('click', () => show('home'))
);

function renderStudy() {
  const [character, reading] = kana[script][studyIndex];
  $('#study-script-title').textContent = scriptName(); $('#study-kana').textContent = character; $('#study-romaji').textContent = reading;
  $('#study-count').textContent = `${studyIndex + 1} / ${kana[script].length}`;
  $('#study-progress').style.width = `${(studyIndex + 1) / kana[script].length * 100}%`;
  $('#study-category').textContent = studyIndex < 46 ? 'KANA BÁSICO' : studyIndex < 71 ? 'DIACRÍTICO' : 'SONIDO CONTRAÍDO';
  $('#study-hint').textContent = hints[reading] || (reading.startsWith('r') ? hints.r : `Se pronuncia “${reading}”`);
  $('#prev-kana').disabled = studyIndex === 0;
  $('#next-kana').disabled = studyIndex === kana[script].length - 1;
  const selected = selectedKana[script].has(character);
  const limitReached = selectedKana[script].size >= MAX_CUSTOM_KANA;
  $('#select-kana').classList.toggle('selected', selected);
  $('#select-kana').setAttribute('aria-pressed', selected);
  $('#select-kana').disabled = !selected && limitReached;
  $('.select-mark').textContent = selected ? '✓' : '＋';
  $('#select-kana-label').textContent = selected ? 'Seleccionado para el test' : limitReached ? 'Límite de 55 alcanzado' : 'Añadir al test';
  updateSelectedCount();
}
function updateSelectedCount() {
  const count = selectedKana[script].size;
  $('#selected-count').textContent = `${count} / ${MAX_CUSTOM_KANA}`;
  $('#study-to-quiz').disabled = count === 0;
  $('#clear-selection').disabled = count === 0;
  $('#study-to-quiz').setAttribute('aria-label', count ? `Iniciar test con ${count} símbolos seleccionados` : 'Selecciona al menos un símbolo');
}
function moveStudy(direction) {
  const last = kana[script].length - 1;
  studyIndex = Math.max(0, Math.min(last, studyIndex + direction)); renderStudy(); pronounceCurrentKana();
}
$('#start-study').addEventListener('click', () => { studyIndex = 0; renderStudy(); show('study'); pronounceCurrentKana(); });
$('#prev-kana').addEventListener('click', () => moveStudy(-1)); $('#next-kana').addEventListener('click', () => moveStudy(1));
$('#play-sound').addEventListener('click', pronounceCurrentKana);
$('#select-kana').addEventListener('click', () => {
  const character = kana[script][studyIndex][0];
  if (selectedKana[script].has(character)) selectedKana[script].delete(character);
  else if (selectedKana[script].size < MAX_CUSTOM_KANA) selectedKana[script].add(character);
  renderStudy();
});
$('#clear-selection').addEventListener('click', () => {
  selectedKana[script].clear();
  renderStudy();
});
$('#study-to-quiz').addEventListener('click', () => startQuiz('selected'));
$('#start-quiz').addEventListener('click', () => startQuiz('all'));

function shuffled(items) { return [...items].sort(() => Math.random() - .5); }
function buildQuiz(pool) {
  return shuffled(pool);
}
function startQuiz(mode = quizMode) {
  quizMode = mode;
  const pool = mode === 'selected' ? kana[script].filter(([character]) => selectedKana[script].has(character)) : kana[script];
  if (!pool.length) return;
  quizItems = mode === 'selected' ? buildQuiz(pool) : buildQuiz(pool).slice(0, 10);
  quizIndex = 0; score = 0; lives = 3; locked = false;
  $('#quiz-script-title').textContent = scriptName(); renderQuestion(); show('quiz'); setTimeout(() => $('#answer').focus(), 200);
}
function renderQuestion() {
  $('#quiz-kana').textContent = quizItems[quizIndex][0]; $('#round-count').textContent = `${quizIndex + 1} / ${quizItems.length}`;
  $('#score').textContent = String(score).padStart(3,'0'); $('#lives').textContent = Array(3).fill(0).map((_,i) => i < lives ? '●' : '○').join(' ');
  $('#lives').setAttribute('aria-label', `${lives} vidas`); $('#answer').value = ''; $('#feedback').textContent = ''; $('#feedback').className = 'feedback'; locked = false;
}
function finishQuiz() {
  $('#final-score').textContent = String(score).padStart(3,'0');
  const maxScore = quizItems.length * 10;
  const successRate = score / maxScore;
  $('#max-score').textContent = maxScore;
  const great = successRate >= .8; $('#result-heading').textContent = great ? '¡Excelente trabajo!' : successRate >= .5 ? '¡Vas por buen camino!' : '¡Sigue practicando!';
  $('#result-copy').textContent = lives === 0 ? 'La ronda terminó, pero cada error es una pista para aprender.' : 'Cada ronda te acerca un poco más a dominar los kana.'; show('results');
}
$('#answer-form').addEventListener('submit', event => {
  event.preventDefault(); if (locked || !$('#answer').value.trim()) return; locked = true;
  const answer = $('#answer').value.trim().toLowerCase(); const expected = quizItems[quizIndex][1]; const correct = answer === expected;
  if (correct) { score += 10; $('#feedback').textContent = `✓ Correcto — ${quizItems[quizIndex][0]} es “${expected}”`; $('#feedback').className = 'feedback correct'; }
  else { lives--; $('#feedback').textContent = `✕ Era “${expected}”`; $('#feedback').className = 'feedback wrong'; }
  $('#score').textContent = String(score).padStart(3,'0'); $('#lives').textContent = Array(3).fill(0).map((_,i) => i < lives ? '●' : '○').join(' ');
  setTimeout(() => { quizIndex++; if (quizIndex >= quizItems.length || lives === 0) finishQuiz(); else { renderQuestion(); $('#answer').focus(); } }, 1100);
});
$('#retry-quiz').addEventListener('click', () => startQuiz(quizMode)); $('#back-home').addEventListener('click', () => show('home'));
document.addEventListener('keydown', event => { if (!$('#study').classList.contains('active')) return; if (event.key === 'ArrowRight') moveStudy(1); if (event.key === 'ArrowLeft') moveStudy(-1); });

function speakJapanese(text) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP'; utterance.rate = .72;
  if (japaneseVoice) utterance.voice = japaneseVoice;
  speechSynthesis.cancel(); speechSynthesis.speak(utterance);
}

function renderLessonConcepts() {
  const visible = lessonConcepts.filter(concept => lessonFilter === 'Todos' || concept.label === lessonFilter);
  $('#concept-grid').innerHTML = visible.map(concept => {
    const index = lessonConcepts.indexOf(concept);
    return `
      <article class="concept-card ${exploredLesson.has(concept.id) ? 'explored' : ''}" data-concept="${concept.id}">
        <button class="concept-heading" type="button" aria-expanded="false">
          <span class="concept-number">${String(index + 1).padStart(2, '0')}</span>
          <span class="concept-label">${concept.label}</span>
          <strong>${concept.title}</strong>
          <small>${concept.summary}</small>
          <span class="concept-open">Explorar <i>↓</i></span>
        </button>
        <div class="concept-details" hidden>
          <div class="concept-tabs" role="tablist" aria-label="Formas de estudiar ${concept.title}">
            <button class="active" type="button" data-panel="understand">Entender</button>
            <button type="button" data-panel="examples">Ver ejemplos</button>
            <button type="button" data-panel="practice">Practicar</button>
          </div>
          <div class="concept-panel" data-panel-content="understand">
            ${concept.explanation.map(text => `<p>${text}</p>`).join('')}
            <div class="pattern-box"><span>ESTRUCTURA</span><b lang="ja">${concept.pattern}</b></div>
            <div class="trap-box"><span>OJO CON ESTO</span><ul>${concept.traps.map(trap => `<li>${trap}</li>`).join('')}</ul></div>
          </div>
          <div class="concept-panel" data-panel-content="examples" hidden>
            <div class="example-list">${concept.examples.map(example => `
              <div class="example-row"><b lang="ja">${example.jp}</b><span>${example.es}</span><small>${example.clue}</small></div>
            `).join('')}</div>
          </div>
          <div class="concept-panel" data-panel-content="practice" hidden>
            <div class="micro-drill">
              <span>PRÁCTICA DE RECUPERACIÓN</span><h4>${concept.drill.prompt}</h4>
              <p>${concept.drill.hint}</p>
              <button class="reveal-answer" type="button">Mostrar respuesta</button>
              <b class="drill-answer" lang="ja" hidden>${concept.drill.answer}</b>
            </div>
          </div>
        </div>
      </article>`;
  }).join('');
  bindLessonConcepts();
  updateLessonStudyProgress();
}

function renderSectionVocabulary(query = '') {
  const vocabulary = currentVocabulary();
  const normalized = query.trim().toLowerCase();
  const visible = vocabulary.filter(word =>
    `${word.jp} ${word.reading} ${word.es}`.toLowerCase().includes(normalized)
  );
  $('#vocabulary-total').textContent = vocabulary.length;
  $('#section-vocabulary-grid').innerHTML = visible.map(word => `
    <button class="vocabulary-card" type="button" data-speak="${word.jp.split('／')[0]}" aria-label="Escuchar ${word.jp}">
      <b lang="ja">${word.jp}</b>
      <span>${word.reading}</span>
      <small>${word.es}</small>
      <i aria-hidden="true">◖))</i>
    </button>
  `).join('');
  $('#vocabulary-empty').hidden = visible.length > 0;
  document.querySelectorAll('.vocabulary-card').forEach(card =>
    card.addEventListener('click', () => speakJapanese(card.dataset.speak))
  );
}

function updateLessonStudyProgress() {
  $('#lesson-study-progress').textContent = `${exploredLesson.size} de ${lessonConcepts.length} temas explorados`;
}

function bindLessonConcepts() {
  document.querySelectorAll('.concept-heading').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.concept-card');
    const details = card.querySelector('.concept-details');
    const opening = details.hidden;
    details.hidden = !opening;
    button.setAttribute('aria-expanded', opening);
    card.classList.toggle('open', opening);
    button.querySelector('.concept-open').innerHTML = opening ? 'Cerrar <i>↑</i>' : 'Explorar <i>↓</i>';
    if (opening) {
      exploredLesson.add(card.dataset.concept);
      card.classList.add('explored');
      updateLessonStudyProgress();
    }
  }));
  document.querySelectorAll('.concept-tabs button').forEach(button => button.addEventListener('click', () => {
    const details = button.closest('.concept-details');
    details.querySelectorAll('.concept-tabs button').forEach(tab => tab.classList.toggle('active', tab === button));
    details.querySelectorAll('.concept-panel').forEach(panel => { panel.hidden = panel.dataset.panelContent !== button.dataset.panel; });
  }));
  document.querySelectorAll('.reveal-answer').forEach(button => button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.hidden = !answer.hidden;
    button.textContent = answer.hidden ? 'Mostrar respuesta' : 'Ocultar respuesta';
  }));
}

document.querySelectorAll('.lesson-filter button').forEach(button => button.addEventListener('click', () => {
  lessonFilter = button.dataset.filter;
  document.querySelectorAll('.lesson-filter button').forEach(item => item.classList.toggle('active', item === button));
  renderLessonConcepts();
}));

function startLessonStudy(mode = lessonStudyMode, lesson = activeLesson) {
  const lessonChanged = lesson !== activeLesson;
  lessonStudyMode = mode;
  activeLesson = lesson;
  const vocabularyMode = mode === 'vocabulary';
  $('#vocabulary-study-section').hidden = !vocabularyMode;
  $('#grammar-study-section').hidden = vocabularyMode;
  $('#lesson-study-number').textContent = `LECCIÓN ${activeLesson}`;
  $('#lesson-study-title').textContent = vocabularyMode ? 'VOCABULARIO' : 'GRAMÁTICA';
  $('#lesson-hero-kicker').textContent = `${vocabularyMode ? 'VOCABULARIO' : 'GRAMÁTICA'} · LECCIÓN ${activeLesson}`;
  $('#lesson-hero-title').innerHTML = vocabularyMode
    ? (activeLesson === 1 ? 'Tus primeras<br />palabras.' : 'Objetos, lugares<br />y precios.')
    : 'La base para<br />presentarte.';
  $('#lesson-hero-copy').textContent = vocabularyMode
    ? 'Estudia la lista completa, busca cualquier término y escucha su pronunciación antes de practicar.'
    : 'Repasa cada concepto con explicaciones, ejemplos y ejercicios breves antes de practicar.';
  if (vocabularyMode) {
    if (lessonChanged) $('#vocabulary-search').value = '';
    $('#section-vocabulary-content').hidden = false;
    $('#toggle-vocabulary').setAttribute('aria-expanded', 'true');
    $('#toggle-vocabulary').innerHTML = 'Ocultar vocabulario <span>↑</span>';
    renderSectionVocabulary($('#vocabulary-search').value);
  } else renderLessonConcepts();
  show('lesson-study');
}

function startLessonQuiz() {
  activeLesson = 1;
  lessonQuizMode = 'concepts';
  lessonQuestions = shuffled(lessonQuestionBank).slice(0, 10);
  lessonIndex = 0;
  lessonCorrect = 0;
  renderLessonQuestion();
  show('lesson-quiz');
}

function buildVocabularyQuestions() {
  return LearningUtils.buildVocabularyQuestions(currentVocabulary());
}

function startLessonVocabularyQuiz(lesson = activeLesson) {
  activeLesson = lesson;
  lessonQuizMode = 'vocabulary';
  lessonQuestions = buildVocabularyQuestions();
  lessonIndex = 0;
  lessonCorrect = 0;
  renderLessonQuestion();
  show('lesson-quiz');
}

function renderLessonQuestion() {
  const question = lessonQuestions[lessonIndex];
  lessonAnswered = false;
  $('#lesson-quiz-number').textContent = `LECCIÓN ${activeLesson}`;
  $('#lesson-topic').textContent = question.topic;
  $('#lesson-round').textContent = `${lessonIndex + 1} / ${lessonQuestions.length}`;
  $('#lesson-score').textContent = `${lessonCorrect} / ${lessonQuestions.length}`;
  $('#lesson-progress').style.width = `${(lessonIndex + 1) / lessonQuestions.length * 100}%`;
  $('#lesson-prompt').textContent = question.prompt;
  $('#lesson-feedback').textContent = '';
  $('#lesson-next').hidden = true;
  $('#lesson-options').innerHTML = question.options.map((option, index) =>
    `<button class="lesson-option" type="button" data-answer="${index}">${option}</button>`
  ).join('');
  document.querySelectorAll('.lesson-option').forEach(button => button.addEventListener('click', answerLessonQuestion));
}

function answerLessonQuestion(event) {
  if (lessonAnswered) return;
  lessonAnswered = true;
  const question = lessonQuestions[lessonIndex];
  const chosen = Number(event.currentTarget.dataset.answer);
  const correct = chosen === question.answer;
  if (correct) lessonCorrect++;
  document.querySelectorAll('.lesson-option').forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add('correct');
    if (index === chosen && !correct) button.classList.add('wrong');
  });
  $('#lesson-score').textContent = `${lessonCorrect} / ${lessonQuestions.length}`;
  $('#lesson-feedback').innerHTML = `<b>${correct ? '✓ Correcto.' : '✕ Repásalo.'}</b> ${question.why}`;
  $('#lesson-next').textContent = lessonIndex === lessonQuestions.length - 1 ? 'Ver resultado →' : 'Siguiente →';
  $('#lesson-next').hidden = false;
}

function finishLessonQuiz() {
  $('#lesson-final-score').textContent = lessonCorrect;
  $('#lesson-final-total').textContent = lessonQuestions.length;
  $('#lesson-result-section').textContent = `LECCIÓN ${activeLesson} COMPLETADA`;
  $('#lesson-result-seal').textContent = activeLesson === 1 ? '一' : '二';
  const rate = lessonCorrect / lessonQuestions.length;
  $('#lesson-result-heading').textContent = rate >= .8 ? '¡Sección dominada!' : rate >= .5 ? '¡Buena base!' : 'Vamos a repasarlo';
  $('#lesson-result-copy').textContent = lessonQuizMode === 'vocabulary'
    ? (rate >= .8 ? 'Has recorrido todo el vocabulario de la sección con muy buen resultado.' : 'Repasa el listado completo y vuelve a intentarlo: ninguna palabra se queda fuera.')
    : (rate >= .8 ? 'Ya puedes construir presentaciones y preguntas básicas con confianza.' : 'Repasa las tarjetas y vuelve a intentarlo: las preguntas cambiarán.');
  show('lesson-results');
}

$('#toggle-vocabulary').addEventListener('click', event => {
  const content = $('#section-vocabulary-content');
  const opening = content.hidden;
  content.hidden = !opening;
  event.currentTarget.setAttribute('aria-expanded', opening);
  event.currentTarget.innerHTML = opening ? 'Ocultar vocabulario <span>↑</span>' : 'Ver vocabulario <span>↓</span>';
  if (opening) renderSectionVocabulary($('#vocabulary-search').value);
});
$('#vocabulary-search').addEventListener('input', event => renderSectionVocabulary(event.target.value));
$('#study-all-vocabulary').addEventListener('click', () => startLessonVocabularyQuiz(activeLesson));
$('#start-lesson-vocabulary').addEventListener('click', () => startLessonStudy('vocabulary', 1));
$('#start-lesson-vocabulary-quiz').addEventListener('click', () => startLessonVocabularyQuiz(1));
$('#start-lesson-2-vocabulary').addEventListener('click', () => startLessonStudy('vocabulary', 2));
$('#start-lesson-2-vocabulary-quiz').addEventListener('click', () => startLessonVocabularyQuiz(2));
$('#start-lesson-grammar').addEventListener('click', () => startLessonStudy('grammar', 1));
$('#start-lesson-grammar-quiz').addEventListener('click', startLessonQuiz);
$('#lesson-active-quiz').addEventListener('click', () => lessonStudyMode === 'vocabulary' ? startLessonVocabularyQuiz() : startLessonQuiz());
$('#lesson-to-quiz-bottom').addEventListener('click', startLessonQuiz);
$('#lesson-quiz-back').addEventListener('click', () => startLessonStudy(lessonQuizMode === 'vocabulary' ? 'vocabulary' : 'grammar', activeLesson));
$('#lesson-next').addEventListener('click', () => {
  if (!lessonAnswered) return;
  lessonIndex++;
  if (lessonIndex >= lessonQuestions.length) finishLessonQuiz();
  else renderLessonQuestion();
});
$('#retry-lesson').addEventListener('click', () => lessonQuizMode === 'vocabulary' ? startLessonVocabularyQuiz() : startLessonQuiz());
$('#review-lesson').addEventListener('click', () => startLessonStudy(lessonQuizMode === 'vocabulary' ? 'vocabulary' : 'grammar', activeLesson));
