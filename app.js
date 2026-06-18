'use strict';

const app = document.getElementById('app');
const backBtn = document.getElementById('backBtn');
const historyBtn = document.getElementById('historyBtn');
const bottomNav = document.getElementById('bottomNav');

const STORAGE_KEY = 'tarot_veil_history_v1';
const DAILY_KEY = 'tarot_veil_daily_v1';

const spreads = [
  {
    id: 'single',
    title: 'Один знак',
    desc: 'Быстрый ответ на вопрос: что главное увидеть прямо сейчас.',
    count: 1,
    positions: ['Ответ']
  },
  {
    id: 'three',
    title: 'Прошлое · Сейчас · Итог',
    desc: 'Классический расклад из трёх карт для ситуации, отношений или решения.',
    count: 3,
    positions: ['Прошлое', 'Сейчас', 'Итог']
  },
  {
    id: 'choice',
    title: 'Выбор пути',
    desc: 'Показывает два сценария, скрытый риск и лучший совет.',
    count: 4,
    positions: ['Путь A', 'Путь B', 'Риск', 'Совет']
  },
  {
    id: 'love',
    title: 'Любовный расклад',
    desc: 'Что чувствуешь ты, что чувствует человек, препятствие и потенциал.',
    count: 4,
    positions: ['Ты', 'Он/она', 'Препятствие', 'Потенциал']
  },
  {
    id: 'shadow',
    title: 'Тень и сила',
    desc: 'Глубокий расклад: страх, ресурс, действие, итог и знак.',
    count: 5,
    positions: ['Страх', 'Ресурс', 'Действие', 'Итог', 'Знак']
  }
];

const majorArcana = [
  ['Шут', '✶', 'начало без старого груза, шанс попробовать иначе, свобода от прежнего сценария', 'импульсивность, хаос, бегство от ответственности, слепой шаг'],
  ['Маг', '✦', 'воля, инструмент в руках, способность запустить процесс и влиять на результат', 'манипуляция, распыление сил, недоверие к собственным навыкам'],
  ['Жрица', '☾', 'интуиция, тайное знание, пауза перед раскрытием фактов', 'самообман, молчание не по делу, игнорирование очевидных сигналов'],
  ['Императрица', '✿', 'рост, забота, плодородная идея, комфорт и земной результат', 'излишняя зависимость от удобства, застой, ожидание без действия'],
  ['Император', '♜', 'структура, границы, контроль, твёрдая позиция и порядок', 'жёсткость, давление, конфликт с авторитетом или правилами'],
  ['Иерофант', '✙', 'традиция, наставник, договор, знание через систему', 'чужие правила душат, формальность сильнее смысла'],
  ['Влюблённые', '♡', 'выбор сердцем, честность, союз, согласование ценностей', 'сомнение, зависимость от чужой реакции, раздвоенность'],
  ['Колесница', '♞', 'рывок вперёд, дисциплина, победа через управление эмоциями', 'спешка, потеря контроля, движение без ясной цели'],
  ['Сила', '♌', 'мягкая власть, выдержка, внутренняя энергия, приручение импульса', 'подавленная злость, усталость, попытка доказать силу через давление'],
  ['Отшельник', '⌁', 'тишина, анализ, дистанция, ответ через одиночное осмысление', 'изоляция, холодность, отказ просить помощь'],
  ['Колесо Фортуны', '◎', 'поворот цикла, шанс, смена фазы, неожиданная развязка', 'залипание в старом круге, зависимость от случая'],
  ['Справедливость', '⚖', 'баланс, честный расчёт, последствия выбора, документы и факты', 'перекос, нечестность, страх признать причину ситуации'],
  ['Повешенный', '⌬', 'пауза, другой угол зрения, жертва ради нового понимания', 'зависание, роль жертвы, промедление без смысла'],
  ['Смерть', '✧', 'завершение старого этапа, очистка, освобождение места', 'страх перемен, удержание того, что уже закончилось'],
  ['Умеренность', '♒', 'исцеление, умеренный темп, смешение двух подходов, баланс', 'качели, нетерпение, крайности вместо аккуратной настройки'],
  ['Дьявол', '♆', 'искушение, зависимость, сильное желание, материальная привязка', 'выход из зависимости, признание цепи, сброс ложного контроля'],
  ['Башня', '⚡', 'резкое раскрытие правды, обнуление иллюзии, слом слабой конструкции', 'страх разрушить старое, попытка замазать трещины'],
  ['Звезда', '✷', 'надежда, восстановление, дальний ориентир, чистый поток', 'потеря веры, истощение, ожидание знака без движения'],
  ['Луна', '☽', 'сны, тревога, тайные мотивы, путь через туман', 'прояснение, выход из иллюзий, тревога теряет силу'],
  ['Солнце', '☉', 'ясность, радость, успех, энергия, открытый результат', 'задержка радости, завышенные ожидания, усталость от публичности'],
  ['Суд', '♢', 'пробуждение, итоговый зов, возвращение темы для решения', 'откладывание финального решения, вина, страх оценки'],
  ['Мир', '◉', 'завершение цикла, интеграция, выход на новый уровень', 'незакрытая петля, почти готовый результат, недоделанный финал']
].map((item, index) => ({
  id: `major-${index}`,
  name: item[0],
  symbol: item[1],
  arcana: 'Старший аркан',
  suit: 'major',
  rank: index,
  upright: item[2],
  reversed: item[3],
  keywords: item[2].split(',').slice(0, 3).map(v => v.trim())
}));

const suits = {
  wands: {
    name: 'Жезлы',
    symbol: '♨',
    element: 'огонь',
    field: 'действия, энергия, амбиции',
    uprightTone: 'нужно действовать, но не сжигать ресурс',
    reversedTone: 'энергия заблокирована или расходуется не туда'
  },
  cups: {
    name: 'Кубки',
    symbol: '☽',
    element: 'вода',
    field: 'чувства, связь, желания',
    uprightTone: 'важны эмоции и качество контакта',
    reversedTone: 'эмоции искажают восприятие или требуют честности'
  },
  swords: {
    name: 'Мечи',
    symbol: '♢',
    element: 'воздух',
    field: 'мысли, конфликт, решения',
    uprightTone: 'нужно назвать вещи прямо и убрать шум',
    reversedTone: 'мысль зациклена, конфликт можно смягчить ясностью'
  },
  pentacles: {
    name: 'Пентакли',
    symbol: '✪',
    element: 'земля',
    field: 'деньги, тело, быт, результат',
    uprightTone: 'ситуация требует практичного шага и терпения',
    reversedTone: 'есть просадка в ресурсе, деньгах или устойчивости'
  }
};

const ranks = [
  ['Туз', 'новый импульс, шанс, зерно результата', 'упущенный старт, слабый фокус, сомнение'],
  ['Двойка', 'выбор, баланс, первая развилка', 'качели, избегание решения, зависание'],
  ['Тройка', 'рост, первая поддержка, расширение', 'недостроенная база, задержка, разрозненность'],
  ['Четвёрка', 'стабилизация, пауза, фундамент', 'застой, закрытость, страх сдвинуться'],
  ['Пятёрка', 'конфликт, проверка, напряжение', 'выход из спора, усталость от борьбы, снижение давления'],
  ['Шестёрка', 'движение к улучшению, помощь, восстановление', 'возврат к старому, задержка, неготовность принять поддержку'],
  ['Семёрка', 'испытание, защита позиции, внутренняя проверка', 'сомнение, перегруз, слабая граница'],
  ['Восьмёрка', 'ускорение, практика, концентрация', 'спешка без качества, расфокус, задержка'],
  ['Девятка', 'почти финал, выносливость, самостоятельность', 'усталость, недоверие, страх последнего шага'],
  ['Десятка', 'итог, нагрузка, завершение этапа', 'перегруз, необходимость снять лишнее, незавершённость'],
  ['Паж', 'новость, обучение, молодой импульс', 'сырость, незрелость, поверхностный интерес'],
  ['Рыцарь', 'движение, напор, стратегия через действие', 'резкость, нестабильность, погоня за быстрым результатом'],
  ['Королева', 'зрелое владение ресурсом, забота, магнетизм', 'закрытость, контроль через эмоции, истощение'],
  ['Король', 'мастерство, управление, зрелое решение', 'жёсткость, авторитарность, потеря гибкости']
];

const minorArcana = Object.entries(suits).flatMap(([suitKey, suit]) => ranks.map((rank, index) => ({
  id: `${suitKey}-${index}`,
  name: `${rank[0]} ${suit.name}`,
  symbol: suit.symbol,
  arcana: `${suit.name} · ${suit.element}`,
  suit: suitKey,
  rank: index + 1,
  upright: `${rank[1]}; сфера карты — ${suit.field}; ${suit.uprightTone}`,
  reversed: `${rank[2]}; сфера карты — ${suit.field}; ${suit.reversedTone}`,
  keywords: [rank[1].split(',')[0], suit.field.split(',')[0], suit.element]
})));

const deck = [...majorArcana, ...minorArcana];

const whispers = [
  'Карты шепчут: ответ уже рядом, но ему нужна точная форма.',
  'Не спрашивай из страха. Спроси из желания увидеть правду.',
  'Сейчас важна не случайность, а то, на какую карту потянется рука.',
  'Там, где есть напряжение, обычно спрятан главный знак.',
  'Сначала смотри на действие. Потом — на обещания.',
  'Туман уходит, когда вопрос становится честным.',
  'Одна карта говорит прямо. Три карты показывают путь.',
  'Не тяни прошлое в новый расклад. Пусть карты говорят заново.'
];

const state = {
  screen: 'home',
  stack: [],
  selectedSpread: null,
  question: '',
  pile: [],
  selectedDraws: [],
  pendingSave: false,
  whisperTimer: null,
  whisperStep: 0,
  deferredInstallPrompt: null
};

function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function seededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = value * 16807 % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function setHistory(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 30)));
}

function saveReading(reading) {
  const history = getHistory();
  setHistory([reading, ...history]);
}

function clearWhisperTimer() {
  if (state.whisperTimer) {
    clearInterval(state.whisperTimer);
    state.whisperTimer = null;
  }
}

function setNav(active) {
  document.querySelectorAll('.nav-item').forEach(button => {
    button.classList.toggle('active', button.dataset.nav === active);
  });
}

function navigate(screen, push = true) {
  clearWhisperTimer();
  if (push && state.screen !== screen) state.stack.push(state.screen);
  state.screen = screen;
  backBtn.hidden = state.stack.length === 0 || screen === 'home';
  render();
}

function goBack() {
  clearWhisperTimer();
  const previous = state.stack.pop() || 'home';
  state.screen = previous;
  backBtn.hidden = state.stack.length === 0 || previous === 'home';
  render();
}

function resetReading() {
  state.selectedSpread = null;
  state.question = '';
  state.pile = [];
  state.selectedDraws = [];
  state.pendingSave = false;
}

function cardOrientation() {
  return Math.random() < 0.32 ? 'reversed' : 'upright';
}

function createDraw(card, position) {
  return {
    ...card,
    position,
    orientation: cardOrientation()
  };
}

function getQuestionText() {
  const value = state.question.trim();
  return value || 'вопрос без текста — общий знак на ближайший период';
}

function buildInterpretation(draw) {
  const base = draw.orientation === 'reversed' ? draw.reversed : draw.upright;
  const mode = draw.orientation === 'reversed'
    ? 'Карта вышла перевёрнутой: здесь важны блок, задержка или скрытый мотив.'
    : 'Карта вышла прямо: энергия проявлена открыто и уже влияет на ситуацию.';
  return `${mode} В позиции «${draw.position}» она показывает: ${base}.`;
}

function buildSynthesis(draws) {
  const majors = draws.filter(card => card.suit === 'major');
  const reversed = draws.filter(card => card.orientation === 'reversed');
  const first = draws[0];
  const last = draws[draws.length - 1];
  const majorText = majors.length
    ? `Старшие арканы усиливают расклад: ситуация не только бытовая, в ней есть смена этапа или внутренний урок.`
    : `Расклад в основном практический: итог зависит от действий, дисциплины и качества решений.`;
  const reversedText = reversed.length
    ? `Перевёрнутые карты показывают, где нельзя давить силой: сначала нужно убрать искажение, страх или лишнюю спешку.`
    : `Почти всё в раскладе проявлено прямо: лучше не затягивать и действовать по видимым фактам.`;

  return `Главный тон задаёт «${first.name}», а финальную точку ставит «${last.name}». ${majorText} ${reversedText} Практический вывод: выбери один конкретный шаг на ближайшие 24 часа и не пытайся решить весь вопрос одним рывком.`;
}

function cardHTML(card) {
  const reversedClass = card.orientation === 'reversed' ? ' reversed' : '';
  const top = card.suit === 'major' ? String(card.rank).padStart(2, '0') : card.name.split(' ')[0];
  return `
    <div class="reveal-card${reversedClass}" aria-label="${escapeHTML(card.name)}">
      <div class="card-corners"><span>${escapeHTML(top)}</span><span>${escapeHTML(card.symbol)}</span></div>
      <div class="card-symbol">${escapeHTML(card.symbol)}</div>
      <div class="card-name-mini">${escapeHTML(card.name)}</div>
    </div>
  `;
}

function renderHome() {
  setNav('home');
  resetReading();
  app.innerHTML = `
    <section class="screen">
      <div class="hero-card">
        <div class="hero-content">
          <span class="eyebrow">интерактивный расклад</span>
          <h1>Карты говорят тише, чем мысли.</h1>
          <p class="lead">Задай вопрос, дождись шёпота колоды, выбери карты и получи расклад с итоговым предсказанием. Полная колода: 78 карт, прямые и перевёрнутые значения.</p>
          <div class="hero-orbit" aria-hidden="true">
            <span class="orbit-ring"></span>
            <span class="orbit-ring"></span>
            <span class="floating-card"></span>
            <span class="floating-card"></span>
            <span class="floating-card"></span>
          </div>
          <div class="action-row">
            <button class="btn" id="quickStartBtn" type="button">Начать расклад</button>
            <button class="btn secondary" id="installBtn" type="button">Добавить на экран</button>
          </div>
          <p class="install-tip">На iPhone: открыть в Safari → «Поделиться» → «На экран Домой». На Android появится установка PWA.</p>
        </div>
      </div>

      <div class="section-title">
        <div>
          <h2>Выбери расклад</h2>
          <p>От короткого ответа до глубокого разбора.</p>
        </div>
      </div>
      <div class="grid">
        ${spreads.map(spread => `
          <button class="spread-card" data-spread="${spread.id}" type="button">
            <span>
              <strong>${escapeHTML(spread.title)}</strong>
              <span>${escapeHTML(spread.desc)}</span>
            </span>
            <span class="spread-count">${spread.count}</span>
          </button>
        `).join('')}
      </div>
      <div class="disclaimer">Приложение создано для развлечения и саморефлексии. Не используй расклады как замену медицинским, юридическим, финансовым или психологическим решениям.</div>
    </section>
  `;

  document.getElementById('quickStartBtn').addEventListener('click', () => startSpread('three'));
  document.getElementById('installBtn').addEventListener('click', installApp);
  document.querySelectorAll('[data-spread]').forEach(button => {
    button.addEventListener('click', () => startSpread(button.dataset.spread));
  });
}

function startSpread(spreadId) {
  const spread = spreads.find(item => item.id === spreadId) || spreads[0];
  state.selectedSpread = spread;
  state.question = '';
  state.selectedDraws = [];
  state.pendingSave = true;
  navigate('question');
}

function renderQuestion() {
  setNav('home');
  const spread = state.selectedSpread || spreads[0];
  app.innerHTML = `
    <section class="screen">
      <div class="section-title">
        <div>
          <h2>${escapeHTML(spread.title)}</h2>
          <p>${spread.count} ${spread.count === 1 ? 'карта' : spread.count < 5 ? 'карты' : 'карт'} · ${escapeHTML(spread.positions.join(' / '))}</p>
        </div>
      </div>
      <div class="form-card">
        <label for="questionInput">Вопрос к картам</label>
        <textarea id="questionInput" maxlength="220" placeholder="Например: что мне важно понять в этой ситуации?">${escapeHTML(state.question)}</textarea>
        <div class="action-row">
          <button class="btn" id="beginWhisperBtn" type="button">Пусть карты прошепчут</button>
          <button class="btn secondary" id="randomQuestionBtn" type="button">Дать вопрос за меня</button>
        </div>
      </div>
      <div class="disclaimer">Чем точнее вопрос, тем точнее трактовка. Лучше спрашивать не «что будет вообще», а «что мне увидеть / сделать / отпустить».</div>
    </section>
  `;
  const input = document.getElementById('questionInput');
  input.addEventListener('input', () => { state.question = input.value; });
  document.getElementById('beginWhisperBtn').addEventListener('click', () => {
    state.question = input.value;
    navigate('whisper');
  });
  document.getElementById('randomQuestionBtn').addEventListener('click', () => {
    const suggestions = [
      'Что мне важно понять в этой ситуации?',
      'Какой шаг сейчас будет самым правильным?',
      'Что я не замечаю, но должен увидеть?',
      'Какой сценарий открывается, если я перестану тянуть прошлое?',
      'Где моя сила в ближайшие 24 часа?'
    ];
    input.value = suggestions[randomInt(suggestions.length)];
    state.question = input.value;
  });
}

function renderWhisper() {
  setNav('home');
  state.whisperStep = 0;
  const firstLine = whispers[randomInt(whispers.length)];
  app.innerHTML = `
    <section class="screen whisper-stage">
      <div class="oracle-sphere" aria-hidden="true"><span class="oracle-sigil">☾</span></div>
      <div class="whisper-line" id="whisperLine">${escapeHTML(firstLine)}</div>
      <div class="progress-track"><div class="progress-bar" id="progressBar"></div></div>
      <button class="btn secondary" id="speakBtn" type="button">Озвучить шёпот</button>
    </section>
  `;

  const line = document.getElementById('whisperLine');
  const bar = document.getElementById('progressBar');
  const steps = 6;

  state.whisperTimer = setInterval(() => {
    state.whisperStep += 1;
    const phrase = whispers[randomInt(whispers.length)];
    line.textContent = phrase;
    bar.style.width = `${Math.min(100, (state.whisperStep / steps) * 100)}%`;
    if (state.whisperStep >= steps) {
      clearWhisperTimer();
      preparePile();
      navigate('choose');
    }
  }, 760);

  document.getElementById('speakBtn').addEventListener('click', () => speak(line.textContent));
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ru-RU';
  utterance.rate = 0.82;
  utterance.pitch = 0.78;
  window.speechSynthesis.speak(utterance);
}

function preparePile() {
  const spread = state.selectedSpread || spreads[0];
  const shuffled = shuffle(deck);
  state.pile = shuffled.slice(0, 18).map((card, index) => ({
    ...card,
    pileIndex: index,
    selected: false
  }));
  state.selectedDraws = [];
  state.pendingSave = true;
}

function renderChoose() {
  setNav('home');
  const spread = state.selectedSpread || spreads[0];
  const remaining = spread.count - state.selectedDraws.length;
  app.innerHTML = `
    <section class="screen">
      <div class="deck-info">
        <span class="deck-count-pill">Осталось выбрать: ${remaining}</span>
        <h2>Выбери ${spread.count === 1 ? 'карту' : 'карты'}</h2>
        <p>Не думай слишком долго. В таких раскладах первая тяга обычно точнее рационального выбора.</p>
      </div>
      <div class="deck-grid">
        ${state.pile.map(card => `
          <button class="deck-card ${card.selected ? 'selected' : ''}" data-index="${card.pileIndex}" type="button" ${card.selected || remaining <= 0 ? 'disabled' : ''} aria-label="Выбрать карту">
            <span class="deck-inner"></span>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.querySelectorAll('.deck-card').forEach(button => {
    button.addEventListener('click', () => selectCard(Number(button.dataset.index)));
  });
}

function selectCard(index) {
  const spread = state.selectedSpread || spreads[0];
  const card = state.pile.find(item => item.pileIndex === index);
  if (!card || card.selected || state.selectedDraws.length >= spread.count) return;
  card.selected = true;
  const position = spread.positions[state.selectedDraws.length] || `Карта ${state.selectedDraws.length + 1}`;
  state.selectedDraws.push(createDraw(card, position));
  if (state.selectedDraws.length >= spread.count) {
    renderChoose();
    setTimeout(() => navigate('result'), 430);
  } else {
    renderChoose();
  }
}

function renderResult() {
  setNav('home');
  const spread = state.selectedSpread || spreads[0];
  const question = getQuestionText();
  const synthesis = buildSynthesis(state.selectedDraws);

  if (state.pendingSave && state.selectedDraws.length) {
    saveReading({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      date: new Date().toISOString(),
      spreadTitle: spread.title,
      question,
      cards: state.selectedDraws.map(card => ({
        name: card.name,
        position: card.position,
        orientation: card.orientation,
        arcana: card.arcana
      })),
      synthesis
    });
    state.pendingSave = false;
  }

  app.innerHTML = `
    <section class="screen">
      <div class="reading-header">
        <span class="eyebrow">расклад завершён</span>
        <h2>${escapeHTML(spread.title)}</h2>
        <p><strong>Вопрос:</strong> ${escapeHTML(question)}</p>
      </div>
      <div class="reading-cards">
        ${state.selectedDraws.map(card => `
          <article class="result-card">
            ${cardHTML(card)}
            <div class="result-copy">
              <h3>${escapeHTML(card.name)} <span class="orientation-tag">${card.orientation === 'reversed' ? 'перевёрнута' : 'прямая'}</span></h3>
              <span class="position-tag">${escapeHTML(card.position)}</span>
              <span class="arcana-tag">${escapeHTML(card.arcana)}</span>
              <p>${escapeHTML(buildInterpretation(card))}</p>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="synthesis">
        <h3>Итоговое предсказание</h3>
        <p>${escapeHTML(synthesis)}</p>
      </div>
      <div class="action-row">
        <button class="btn" id="newReadingBtn" type="button">Новый расклад</button>
        <button class="btn secondary" id="shareBtn" type="button">Скопировать итог</button>
      </div>
    </section>
  `;

  document.getElementById('newReadingBtn').addEventListener('click', () => navigate('home'));
  document.getElementById('shareBtn').addEventListener('click', () => copyReading(spread.title, question, synthesis));
}

async function copyReading(title, question, synthesis) {
  const cardsText = state.selectedDraws
    .map(card => `${card.position}: ${card.name} (${card.orientation === 'reversed' ? 'перевёрнута' : 'прямая'})`)
    .join('\n');
  const text = `${title}\nВопрос: ${question}\n\n${cardsText}\n\nИтог: ${synthesis}`;
  try {
    await navigator.clipboard.writeText(text);
    toast('Итог скопирован');
  } catch {
    toast('Не удалось скопировать');
  }
}

function renderDaily() {
  setNav('daily');
  const today = new Date();
  const key = today.toISOString().slice(0, 10);
  let daily;
  try {
    const saved = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
    if (saved && saved.key === key) daily = saved;
  } catch {}

  if (!daily) {
    const seed = Number(key.replace(/-/g, ''));
    const rand = seededRandom(seed);
    const card = deck[Math.floor(rand() * deck.length)];
    daily = {
      key,
      card: { ...card, position: 'Карта дня', orientation: rand() < 0.32 ? 'reversed' : 'upright' }
    };
    localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
  }

  const card = daily.card;
  app.innerHTML = `
    <section class="screen">
      <div class="reading-header">
        <span class="eyebrow">личный знак дня</span>
        <h2>Карта дня</h2>
        <p>${today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>
      <article class="result-card">
        ${cardHTML(card)}
        <div class="result-copy">
          <h3>${escapeHTML(card.name)} <span class="orientation-tag">${card.orientation === 'reversed' ? 'перевёрнута' : 'прямая'}</span></h3>
          <span class="arcana-tag">${escapeHTML(card.arcana)}</span>
          <p>${escapeHTML(buildInterpretation(card))}</p>
        </div>
      </article>
      <div class="synthesis">
        <h3>Фокус на день</h3>
        <p>${escapeHTML(buildDailyAdvice(card))}</p>
      </div>
      <div class="action-row">
        <button class="btn secondary" id="goSpreadBtn" type="button">Сделать полный расклад</button>
      </div>
    </section>
  `;
  document.getElementById('goSpreadBtn').addEventListener('click', () => navigate('home'));
}

function buildDailyAdvice(card) {
  if (card.orientation === 'reversed') {
    return `Сегодня «${card.name}» просит не ускорять ситуацию. Сначала убери один блок: лишний страх, лишний разговор, лишнее обещание или лишнюю нагрузку. Лучший шаг — маленький, но честный.`;
  }
  return `Сегодня «${card.name}» усиливает тему карты: ${card.upright}. Лучший шаг — использовать этот импульс сразу, пока день не утянул в автоматические дела.`;
}

function renderHistory() {
  setNav('history');
  const history = getHistory();
  app.innerHTML = `
    <section class="screen">
      <div class="section-title">
        <div>
          <h2>История</h2>
          <p>Последние расклады сохраняются только на этом устройстве.</p>
        </div>
      </div>
      ${history.length ? `
        <div class="history-list">
          ${history.map(item => `
            <article class="history-item">
              <header>
                <strong>${escapeHTML(item.spreadTitle)}</strong>
                <time>${new Date(item.date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })}</time>
              </header>
              <p>${escapeHTML(item.question)}</p>
              <p>${escapeHTML(item.cards.map(card => `${card.position}: ${card.name}`).join(' · '))}</p>
            </article>
          `).join('')}
        </div>
        <div class="action-row"><button class="btn ghost" id="clearHistoryBtn" type="button">Очистить историю</button></div>
      ` : `
        <div class="empty-state">
          <span class="big">☾</span>
          <h3>История пока пустая</h3>
          <p>Сделай первый расклад, и он появится здесь.</p>
        </div>
      `}
    </section>
  `;

  const clearBtn = document.getElementById('clearHistoryBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      renderHistory();
    });
  }
}

function toast(message) {
  const previous = document.querySelector('.toast');
  if (previous) previous.remove();
  const node = document.createElement('div');
  node.className = 'toast';
  node.textContent = message;
  Object.assign(node.style, {
    position: 'fixed',
    left: '50%',
    bottom: '96px',
    transform: 'translateX(-50%)',
    zIndex: '80',
    padding: '12px 16px',
    borderRadius: '999px',
    background: 'rgba(248, 237, 255, 0.92)',
    color: '#140c21',
    fontWeight: '850',
    boxShadow: '0 14px 40px rgba(0,0,0,.28)'
  });
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 1900);
}

function installApp() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    state.deferredInstallPrompt = null;
    return;
  }
  toast('На iPhone: Safari → Поделиться → На экран Домой');
}

function render() {
  if (state.screen === 'home') renderHome();
  if (state.screen === 'question') renderQuestion();
  if (state.screen === 'whisper') renderWhisper();
  if (state.screen === 'choose') renderChoose();
  if (state.screen === 'result') renderResult();
  if (state.screen === 'daily') renderDaily();
  if (state.screen === 'history') renderHistory();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

backBtn.addEventListener('click', goBack);
historyBtn.addEventListener('click', () => navigate('history'));
bottomNav.addEventListener('click', event => {
  const button = event.target.closest('[data-nav]');
  if (!button) return;
  const target = button.dataset.nav;
  if (target === 'home') navigate('home');
  if (target === 'daily') navigate('daily');
  if (target === 'history') navigate('history');
});

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  state.deferredInstallPrompt = event;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderHome();
