const lessonVocabulary = {
  saludos: [
    { jp:'おはよう', reading:'ohayou', es:'buenos días (informal)' },
    { jp:'おはようございます', reading:'ohayou gozaimasu', es:'buenos días (formal)' },
    { jp:'こんにちは', reading:'konnichiwa', es:'hola / buenas tardes' },
    { jp:'こんばんは', reading:'konbanwa', es:'buenas tardes / noches' },
    { jp:'さようなら', reading:'sayounara', es:'adiós' },
    { jp:'じゃあ、また', reading:'jaa, mata', es:'hasta luego' },
    { jp:'おやすみなさい', reading:'oyasuminasai', es:'buenas noches (al retirarse)' },
    { jp:'ありがとう', reading:'arigatou', es:'gracias' }
  ],
  numeros: [
    { jp:'ゼロ／れい', reading:'zero / rei', es:'cero' },
    { jp:'いち', reading:'ichi', es:'uno' },
    { jp:'に', reading:'ni', es:'dos' },
    { jp:'さん', reading:'san', es:'tres' },
    { jp:'よん／し', reading:'yon / shi', es:'cuatro' },
    { jp:'ご', reading:'go', es:'cinco' },
    { jp:'ろく', reading:'roku', es:'seis' },
    { jp:'なな／しち', reading:'nana / shichi', es:'siete' },
    { jp:'はち', reading:'hachi', es:'ocho' },
    { jp:'きゅう／く', reading:'kyuu / ku', es:'nueve' },
    { jp:'じゅう', reading:'juu', es:'diez' },
    { jp:'ひゃく', reading:'hyaku', es:'cien' }
  ],
  desu: [
    { jp:'わたし', reading:'watashi', es:'yo' },
    { jp:'がくせい', reading:'gakusei', es:'estudiante' },
    { jp:'せんせい', reading:'sensei', es:'profesor/a; tratamiento para docentes' },
    { jp:'にほんじん', reading:'nihonjin', es:'persona japonesa' },
    { jp:'アメリカじん', reading:'amerikajin', es:'persona estadounidense' },
    { jp:'だいがく', reading:'daigaku', es:'universidad' },
    { jp:'こうこう', reading:'koukou', es:'instituto / bachillerato' }
  ],
  preguntas: [
    { jp:'なん／なに', reading:'nan / nani', es:'qué' },
    { jp:'だれ', reading:'dare', es:'quién' },
    { jp:'どこ', reading:'doko', es:'dónde' },
    { jp:'なんさい', reading:'nansai', es:'qué edad / cuántos años' },
    { jp:'おいくつ', reading:'oikutsu', es:'qué edad (cortés)' },
    { jp:'なんねんせい', reading:'nannensei', es:'de qué curso' },
    { jp:'はい', reading:'hai', es:'sí' },
    { jp:'いいえ', reading:'iie', es:'no' }
  ],
  no: [
    { jp:'ともだち', reading:'tomodachi', es:'amigo/a' },
    { jp:'にほんご', reading:'nihongo', es:'idioma japonés' },
    { jp:'えいご', reading:'eigo', es:'idioma inglés' },
    { jp:'せんこう', reading:'senkou', es:'especialidad universitaria' },
    { jp:'なまえ', reading:'namae', es:'nombre' },
    { jp:'でんわばんごう', reading:'denwa bangou', es:'número de teléfono' }
  ],
  perfil: [
    { jp:'おなまえ', reading:'onamae', es:'nombre (forma cortés)' },
    { jp:'しごと', reading:'shigoto', es:'trabajo / ocupación' },
    { jp:'かいしゃいん', reading:'kaishain', es:'empleado/a de empresa' },
    { jp:'きょうし', reading:'kyoushi', es:'docente (como profesión propia)' },
    { jp:'いしゃ', reading:'isha', es:'médico/a' },
    { jp:'だいがくいんせい', reading:'daigakuinsei', es:'estudiante de posgrado' },
    { jp:'いちねんせい', reading:'ichinensei', es:'estudiante de primer curso' },
    { jp:'りゅうがくせい', reading:'ryuugakusei', es:'estudiante extranjero/a' }
  ],
  hora: [
    { jp:'いま', reading:'ima', es:'ahora' },
    { jp:'じ', reading:'ji', es:'hora en punto; sufijo de hora' },
    { jp:'はん', reading:'han', es:'media; treinta minutos' },
    { jp:'なんじ', reading:'nanji', es:'qué hora' },
    { jp:'ごぜん', reading:'gozen', es:'a. m. / antes del mediodía' },
    { jp:'ごご', reading:'gogo', es:'p. m. / después del mediodía' },
    { jp:'ひる', reading:'hiru', es:'mediodía / día' },
    { jp:'よる', reading:'yoru', es:'noche' }
  ],
  telefono: [
    { jp:'でんわ', reading:'denwa', es:'teléfono / llamada' },
    { jp:'ばんごう', reading:'bangou', es:'número identificador' },
    { jp:'けいたい', reading:'keitai', es:'teléfono móvil' },
    { jp:'メール', reading:'meeru', es:'correo electrónico / mensaje' },
    { jp:'じゅうしょ', reading:'juusho', es:'dirección postal' },
    { jp:'こちら', reading:'kochira', es:'aquí / esta persona (cortés)' }
  ]
};

const lessonSectionVocabulary = Object.values(lessonVocabulary).flat();
