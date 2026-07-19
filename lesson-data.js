const lessonConcepts = [
  {
    id: 'saludos',
    label: 'Conversación',
    title: 'Saludos cotidianos',
    summary: 'Aprende la expresión completa y el contexto en que suena natural.',
    explanation: [
      'Los saludos japoneses no se construyen palabra por palabra: se memorizan como bloques. La elección depende sobre todo de la hora, la cercanía y el nivel de cortesía.',
      'ございます eleva la cortesía de おはよう. Con amistades puedes usar solo おはよう; con docentes o personas que acabas de conocer, usa la forma larga.'
    ],
    pattern: 'momento + relación → saludo adecuado',
    examples: [
      { jp: 'おはようございます。', es: 'Buenos días. (formal)', clue: 'Por la mañana; seguro en clase o con desconocidos.' },
      { jp: 'こんにちは。', es: 'Hola / buenas tardes.', clue: 'Saludo general durante el día.' },
      { jp: 'こんばんは。', es: 'Buenas tardes / noches.', clue: 'Al encontrarse cuando ya ha anochecido.' },
      { jp: 'じゃあ、また。', es: 'Bueno, hasta luego.', clue: 'Despedida informal; no significa “buenas noches”.' }
    ],
    traps: ['さようなら puede sonar a despedida larga o formal; entre compañeros suele ser más natural じゃあ、また.', 'おやすみなさい se dice al retirarse o antes de dormir, no al llegar.'],
    drill: { prompt: 'Llegas a clase a las 8:00 y saludas al profesor. ¿Qué dices?', hint: 'Necesitas el saludo de mañana en registro formal.', answer: 'おはようございます。' }
  },
  {
    id: 'numeros',
    label: 'Números',
    title: 'Números esenciales',
    summary: 'Reconoce los números y sus lecturas alternativas antes de usarlos en edad, hora o teléfono.',
    explanation: [
      'Del 11 al 99, el sistema es regular: decenas + unidades. じゅう es diez, por lo que 42 es よんじゅうに. Para las centenas se añade ひゃく.',
      '4, 7 y 9 tienen más de una lectura. En esta lección encontrarás especialmente よん, なな y きゅう; la lectura cambia en algunas palabras fijas.'
    ],
    pattern: '百 + 十 + unidad → ひゃく + じゅう + número',
    examples: [
      { jp: 'よんじゅうに', es: '42', clue: 'よん (4) × 10 + に (2).' },
      { jp: 'ななじゅうきゅう', es: '79', clue: 'なな (7) × 10 + きゅう (9).' },
      { jp: 'ひゃくごじゅうなな', es: '157', clue: '100 + 50 + 7.' },
      { jp: 'ゼロ・はち・きゅう', es: '0 · 8 · 9', clue: 'En un teléfono se leen los dígitos por separado.' }
    ],
    traps: ['No leas un teléfono como una cantidad completa: 204 es に・ゼロ・よん.', 'Cuatro en la hora es よじ, no よんじ; siete suele ser しちじ y nueve くじ.'],
    drill: { prompt: 'Descompón 68 y escríbelo en hiragana.', hint: '60 es ろくじゅう; después añade 8.', answer: 'ろくじゅうはち' }
  },
  {
    id: 'desu',
    label: 'Gramática',
    title: 'X は Y です',
    summary: 'Presenta una persona o cosa indicando primero el tema y después la información nueva.',
    explanation: [
      'は señala de qué vas a hablar. Aunque se escribe con el kana は (ha), como partícula se pronuncia «wa». Y aporta la información sobre ese tema.',
      'です da a la frase un tono cortés. No equivale siempre de forma literal a «ser»: su función principal aquí es cerrar educadamente un predicado nominal.'
    ],
    pattern: 'X は Y です。  →  En cuanto a X, es Y.',
    examples: [
      { jp: 'わたしは メアリーです。', es: 'Yo soy Mary.', clue: 'わたし es el tema; メアリー es la identidad.' },
      { jp: 'たけしさんは がくせいです。', es: 'Takeshi es estudiante.', clue: 'さん es un tratamiento; no se usa normalmente con el nombre propio.' },
      { jp: 'おがわせんせいは にほんじんです。', es: 'La profesora Ogawa es japonesa.', clue: 'せんせい puede ir unido al apellido como título.' }
    ],
    traps: ['No traduzcas は como «es»: は marca el tema y です cierra el predicado.', 'Evita decir わたしはフランツさんです sobre ti: さん se reserva para otras personas.'],
    drill: { prompt: 'Ordena: estudiante / Ken / es.', hint: 'Ken es el tema; estudiante aporta la información.', answer: 'ケンさんは がくせいです。' }
  },
  {
    id: 'preguntas',
    label: 'Gramática',
    title: 'Preguntas con か',
    summary: 'Transforma una frase cortés en pregunta y aprende a colocar las palabras interrogativas.',
    explanation: [
      'Añade か al final de una frase en です para convertirla en pregunta. El orden no se invierte como en español y, en escritura japonesa cuidada, no hace falta «?».',
      'Una palabra interrogativa ocupa el lugar de la información desconocida: なん (qué), なんさい (qué edad), なんねんせい (qué curso) o なんじ (qué hora).'
    ],
    pattern: 'X は Y ですか。 / X は なんですか。',
    examples: [
      { jp: 'メアリーさんは がくせいですか。', es: '¿Mary es estudiante?', clue: 'La frase afirmativa conserva su orden y recibe か.' },
      { jp: 'せんこうは なんですか。', es: '¿Cuál es tu especialidad?', clue: 'なん ocupa el lugar de la especialidad desconocida.' },
      { jp: 'なんねんせいですか。', es: '¿De qué curso eres?', clue: 'El tema puede omitirse si ya está claro.' },
      { jp: 'なんさいですか。', es: '¿Cuántos años tienes?', clue: 'おいくつですか es una alternativa más cortés.' }
    ],
    traps: ['No añadas か después de una pregunta informal por imitación automática; aquí practicamos el patrón cortés con ですか.', 'なん cambia de sentido con el contador: なんじ es «qué hora», no «qué».'],
    drill: { prompt: 'Convierte «Ana es profesora» en una pregunta cortés.', hint: 'Mantén toda la frase y añade una sola partícula.', answer: 'アナさんは せんせいですか。' }
  },
  {
    id: 'no',
    label: 'Gramática',
    title: 'Relación con の',
    summary: 'Conecta dos sustantivos para expresar posesión, afiliación, procedencia o tipo.',
    explanation: [
      'En A の B, B es la idea principal y A la concreta. Para entenderlo, empieza por el final: せんせい es profesor; にほんごのせんせい es profesor de japonés.',
      'La misma estructura cubre relaciones que en español expresamos con «de», un posesivo o un adjetivo. El contexto decide la traducción natural.'
    ],
    pattern: 'A の B  →  B relacionado con A',
    examples: [
      { jp: 'わたしの ともだち', es: 'mi amigo/a', clue: 'Literalmente: amigo relacionado conmigo.' },
      { jp: 'にほんごの せんせい', es: 'profesor/a de japonés', clue: 'Tipo o campo de enseñanza.' },
      { jp: 'だいがくの がくせい', es: 'estudiante universitario/a', clue: 'Afiliación a una universidad.' },
      { jp: 'にほんの だいがく', es: 'universidad de Japón / japonesa', clue: 'Procedencia o localización.' }
    ],
    traps: ['El orden importa: にほんごのせんせい no es «el japonés del profesor».', 'No insertes です dentro del grupo nominal; primero completa A の B y después, si hace falta, añade です.'],
    drill: { prompt: 'Construye «el número de teléfono de Takeshi».', hint: 'La idea principal, でんわばんごう, va al final.', answer: 'たけしさんの でんわばんごう' }
  },
  {
    id: 'perfil',
    label: 'Conversación',
    title: 'Tu perfil personal',
    summary: 'Combina las estructuras para preguntar y responder nombre, ocupación, carrera, curso y edad.',
    explanation: [
      'En una conversación real, el tema que ya se entiende suele omitirse. おなまえは？ literalmente deja el resto sin decir, pero se interpreta como «¿y tu nombre?».',
      'Responde con la información justa. Repetir わたしは en cada frase es gramatical, pero puede resultar mecánico cuando el contexto ya eres tú.'
    ],
    pattern: 'dato は なんですか。 → [respuesta] です。',
    examples: [
      { jp: 'おなまえは？ — ソラです。', es: '¿Tu nombre? — Soy Sora.', clue: 'お añade cortesía a なまえ.' },
      { jp: 'おしごとは？ — かいしゃいんです。', es: '¿A qué te dedicas? — Soy oficinista.', clue: 'El predicado basta como respuesta.' },
      { jp: 'せんこうは なんですか。', es: '¿Cuál es tu especialidad?', clue: 'せんこう se usa en contexto académico.' },
      { jp: 'いちねんせいです。', es: 'Estoy en primer curso.', clue: 'Curso: número + ねんせい.' }
    ],
    traps: ['せんせい suele ser una forma de dirigirse a docentes; para decir tu propia profesión se usa きょうし.', 'おしごと pregunta por trabajo; せんこう pregunta por estudios.'],
    drill: { prompt: 'Responde de forma natural: せんこうは なんですか。', hint: 'Elige una especialidad y termina con です.', answer: 'にほんごです。 (por ejemplo)' }
  },
  {
    id: 'hora',
    label: 'Números',
    title: 'La hora',
    summary: 'Pregunta y di horas en punto o y media, prestando atención a tres lecturas irregulares.',
    explanation: [
      'La hora se forma con número + じ. Para preguntar, usa いま なんじですか. はん después de la hora significa «y media».',
      'Las lecturas de 4, 7 y 9 cambian: よじ, しちじ y くじ. Estas formas conviene memorizarlas como unidades.'
    ],
    pattern: 'いま [número]じ(はん)です。',
    examples: [
      { jp: 'いま ごじです。', es: 'Ahora son las cinco.', clue: 'ご + じ.' },
      { jp: 'しちじはんです。', es: 'Son las siete y media.', clue: '7:00 usa しちじ; はん añade 30 minutos.' },
      { jp: 'よじです。', es: 'Son las cuatro.', clue: 'Excepción: よじ, no よんじ.' },
      { jp: 'くじです。', es: 'Son las nueve.', clue: 'Excepción: くじ, no きゅうじ.' }
    ],
    traps: ['じ es el contador de hora; じかん expresa una duración de horas.', 'No uses las lecturas generales よん y きゅう delante de じ.'],
    drill: { prompt: 'Escribe «Ahora son las 9:30».', hint: 'Recuerda la lectura irregular de 9 y añade はん.', answer: 'いま くじはんです。' }
  },
  {
    id: 'telefono',
    label: 'Números',
    title: 'Teléfono y datos',
    summary: 'Pide un número de teléfono y dilo dígito a dígito con pausas claras.',
    explanation: [
      'でんわばんごう significa «número de teléfono». La pregunta completa usa la misma estructura con なん: でんわばんごうは なんですか.',
      'Los números de teléfono se leen como una secuencia, no como una cantidad. Los guiones se expresan con una pausa o con の.'
    ],
    pattern: 'でんわばんごうは なんですか。 → dígito・dígito・dígito',
    examples: [
      { jp: 'でんわばんごうは なんですか。', es: '¿Cuál es tu número de teléfono?', clue: 'なん sustituye al dato desconocido.' },
      { jp: 'ゼロ・なな・さん の に・いち・よん', es: '073-214', clue: 'Cada cifra conserva su posición.' },
      { jp: 'よん・きゅう・ゼロ', es: '490', clue: 'No se lee よんひゃくきゅうじゅう.' }
    ],
    traps: ['No agrupes las cifras como centenas o decenas.', 'Para cero, ゼロ es una opción clara y habitual en números de teléfono.'],
    drill: { prompt: 'Lee 205 como parte de un teléfono.', hint: 'Tres dígitos, tres lecturas independientes.', answer: 'に・ゼロ・ご' }
  }
];

const lessonQuestionBank = [
  { topic:'SALUDOS', prompt:'¿Qué saludo formal usarías por la mañana?', options:['おはようございます','こんばんは','さようなら','ありがとう'], answer:0, why:'おはようございます es «buenos días» en registro formal.' },
  { topic:'SALUDOS', prompt:'Llegas a una reunión por la noche. ¿Qué saludo corresponde?', options:['おやすみなさい','こんばんは','じゃあ、また','おはよう'], answer:1, why:'こんばんは se usa al encontrarse durante la tarde-noche; おやすみなさい es al retirarse o dormir.' },
  { topic:'SALUDOS', prompt:'¿Qué expresión funciona como despedida informal entre compañeros?', options:['じゃあ、また','こんにちは','おはようございます','こんばんは'], answer:0, why:'じゃあ、また equivale a «bueno, hasta luego».' },
  { topic:'NÚMEROS', prompt:'¿Qué número es きゅう?', options:['4','7','8','9'], answer:3, why:'きゅう es una lectura habitual del número 9.' },
  { topic:'NÚMEROS', prompt:'Convierte ひゃくごじゅうなな a cifras.', options:['157','175','507','1.057'], answer:0, why:'ひゃく (100) + ごじゅう (50) + なな (7) = 157.' },
  { topic:'NÚMEROS', prompt:'¿Cómo se construye 68?', options:['ろくじゅうはち','はちじゅうろく','ろくひゃくはち','ろくはち'], answer:0, why:'ろくじゅう es 60 y はち añade 8.' },
  { topic:'GRAMÁTICA', prompt:'Completa: たけしさん ___ がくせいです。', options:['の','か','は','じ'], answer:2, why:'は marca a Takeshi como tema de la frase.' },
  { topic:'GRAMÁTICA', prompt:'¿Cuál significa «La profesora Ogawa es japonesa»?', options:['おがわせんせいは にほんじんです。','おがわせんせいの にほんじんです。','おがわせんせいは にほんじんですか。','にほんじんは おがわせんせいの。'], answer:0, why:'La estructura afirmativa es X は Y です.' },
  { topic:'GRAMÁTICA', prompt:'Cuando は funciona como partícula, ¿cómo se pronuncia?', options:['ha','wa','ba','pa'], answer:1, why:'Se escribe は, pero la partícula temática se pronuncia «wa».' },
  { topic:'PREGUNTAS', prompt:'¿Qué se añade al final de una frase cortés para convertirla en pregunta?', options:['の','は','じ','か'], answer:3, why:'La partícula か al final marca una pregunta.' },
  { topic:'PREGUNTAS', prompt:'¿Cómo preguntas «¿Cuántos años tienes?»?', options:['なんじですか。','なんさいですか。','なんねんせいですか。','なんですか。'], answer:1, why:'なんさい significa «cuántos años».' },
  { topic:'PREGUNTAS', prompt:'¿Qué pregunta pide el curso académico?', options:['なんじですか。','なんさいですか。','なんねんせいですか。','なんばんですか。'], answer:2, why:'なんねんせい pregunta «¿de qué curso?».' },
  { topic:'GRAMÁTICA', prompt:'¿Qué significa にほんごの せんせい?', options:['Un estudiante japonés','Una universidad japonesa','Profesor/a de japonés','El japonés del profesor'], answer:2, why:'の enlaza にほんご con せんせい: profesor/a de lengua japonesa.' },
  { topic:'GRAMÁTICA', prompt:'Completa «mi amigo»: わたし ___ ともだち', options:['は','の','か','です'], answer:1, why:'わたしの ともだち significa «mi amigo/a».' },
  { topic:'GRAMÁTICA', prompt:'En A の B, ¿cuál es la idea principal?', options:['A','B','の','Ninguna'], answer:1, why:'B es el sustantivo principal y A especifica su relación o tipo.' },
  { topic:'PERFIL', prompt:'¿Qué pregunta pide la ocupación?', options:['おなまえは？','おしごとは？','なんじですか。','せんこうは なんですか。'], answer:1, why:'おしごとは？ pregunta «¿A qué te dedicas?».' },
  { topic:'PERFIL', prompt:'¿Qué pregunta pide la especialidad universitaria?', options:['せんこうは なんですか。','なんねんせいですか。','おなまえは？','でんわばんごうは？'], answer:0, why:'せんこう significa especialidad o carrera.' },
  { topic:'PERFIL', prompt:'¿Cuál es una respuesta natural a おなまえは？', options:['ごじです。','メアリーです。','がくせいですか。','にほんごの。'], answer:1, why:'Cuando el contexto está claro, basta con decir el nombre + です.' },
  { topic:'HORA', prompt:'¿Cómo dices «Son las cinco»?', options:['ごじです。','ごさいです。','ごねんです。','ごはんです。'], answer:0, why:'La hora se forma con el número + じ.' },
  { topic:'HORA', prompt:'¿Qué hora es じゅうにじはん?', options:['12:00','12:15','12:30','2:30'], answer:2, why:'じゅうにじ es 12:00 y はん significa «y media».' },
  { topic:'HORA', prompt:'Elige la lectura correcta para las 4:00.', options:['よんじ','しじ','よじ','よじかん'], answer:2, why:'4:00 se lee よじ; es una lectura irregular.' },
  { topic:'HORA', prompt:'Elige la lectura correcta para las 9:30.', options:['きゅうじはん','くじはん','くじさんじゅう','きゅうはん'], answer:1, why:'9:00 usa la lectura irregular くじ y はん indica media hora.' },
  { topic:'TELÉFONO', prompt:'¿Cómo se lee 490 dentro de un teléfono?', options:['よんひゃくきゅうじゅう','よん・きゅう・ゼロ','しじゅうきゅう','よん・く・れい'], answer:1, why:'En teléfonos se lee cada dígito por separado.' },
  { topic:'TELÉFONO', prompt:'¿Qué significa でんわばんごうは なんですか。?', options:['¿Qué hora es?','¿Qué edad tienes?','¿Cuál es tu teléfono?','¿Cuál es tu especialidad?'], answer:2, why:'でんわばんごう es «número de teléfono» y なん pide el dato desconocido.' }
];
