/**
 * catalog.js — каталог вопросов интервью (единственный источник правды).
 *
 * У каждого вопроса есть:
 *   id      — стабильный идентификатор (B2.1);
 *   prompt  — формулировка для пользователя;
 *   options — варианты { label, patch } — какой patch брифа применить;
 *   skip    — что делать, если ответ «не знаю» (дефолт + запись в assumed).
 *
 * Агент НЕ придумывает вопросы сам: он берёт следующий вопрос из
 * `brandbook next` / `brandbook status`.
 */

const BLOCKS = [
  {
    id: 'B1',
    title: 'Бренд и контекст',
    questions: [
      {
        id: 'B1.1',
        critical: true,
        prompt: 'Как называется бренд/продукт и чем он занимается? Одно-два предложения.',
        fields: ['brand.name', 'brand.description'],
        skip: null,
      },
      {
        id: 'B1.2',
        prompt: 'Кто целевая аудитория? (B2B/B2C, возраст, профессионалы или массовый рынок)',
        fields: ['brand.audience'],
        skip: 'brand.audience',
      },
      {
        id: 'B1.3',
        prompt: 'Опишите характер бренда 3–5 прилагательными (строгий, дружелюбный, премиальный…).',
        fields: ['brand.traits'],
        skip: 'brand.traits',
      },
      {
        id: 'B1.4',
        prompt: 'На какие бренды/сайты хочется быть похожим и на какие — нет?',
        fields: ['brand.references'],
        skip: 'brand.references',
      },
    ],
  },
  {
    id: 'B2',
    title: 'Цвет',
    questions: [
      {
        id: 'B2.1',
        critical: true,
        prompt: 'Основной цвет бренда? Пришлите HEX (можно несколько оттенков), или выберите вариант.',
        fields: ['color.primary'],
        options: [
          { label: 'Синий #2563EB', patch: { color: { primary: '#2563EB' } } },
          { label: 'Бирюзовый #0F766E', patch: { color: { primary: '#0F766E' } } },
          { label: 'Фиолетовый #7C3AED', patch: { color: { primary: '#7C3AED' } } },
          { label: 'Оранжевый #EA580C', patch: { color: { primary: '#EA580C' } } },
        ],
        skip: 'color.primary',
      },
      {
        id: 'B2.2',
        prompt: 'Есть вторичный и акцентный цвета? Если нет — напишите «нет».',
        fields: ['color.secondary', 'color.accent'],
        skip: 'color.secondary',
      },
      {
        id: 'B2.3',
        prompt: 'Нейтральная шкала: холодные серые, тёплые или чистые нейтральные?',
        fields: ['color.neutral'],
        options: [
          { label: 'Холодные (cool)', patch: { color: { neutral: 'cool' } } },
          { label: 'Тёплые (warm)', patch: { color: { neutral: 'warm' } } },
          { label: 'Чистые (pure)', patch: { color: { neutral: 'pure' } } },
        ],
        skip: 'color.neutral',
      },
      {
        id: 'B2.4',
        prompt: 'Семантические цвета (success / warning / destructive / info) — свои или стандартные?',
        fields: ['color.semantic'],
        skip: 'color.semantic',
      },
      {
        id: 'B2.5',
        prompt: 'Тёмная тема: не нужна, как опция или по умолчанию?',
        fields: ['color.darkMode'],
        options: [
          { label: 'Опция (переключатель)', patch: { color: { darkMode: 'optional' } } },
          { label: 'По умолчанию', patch: { color: { darkMode: 'default' } } },
          { label: 'Не нужна', patch: { color: { darkMode: 'none' } } },
        ],
        skip: 'color.darkMode',
      },
    ],
  },
  {
    id: 'B3',
    title: 'Типографика',
    questions: [
      {
        id: 'B3.1',
        critical: true,
        prompt: 'Шрифт заголовков? (Google Fonts, системный стек или файл)',
        fields: ['typography.heading'],
        skip: 'typography.heading',
      },
      {
        id: 'B3.2',
        critical: true,
        prompt: 'Шрифт основного текста? (может совпадать с заголовками)',
        fields: ['typography.body'],
        skip: 'typography.body',
      },
      {
        id: 'B3.3',
        prompt: 'Нужен моноширинный шрифт (для кода/цифр)? Какой?',
        fields: ['typography.mono'],
        skip: 'typography.mono',
      },
      {
        id: 'B3.4',
        prompt: 'Базовый размер текста и плотность: 14 / 16 / 18 px; компактная / обычная / воздушная.',
        fields: ['typography.baseSize', 'typography.density'],
        options: [
          { label: '16px, обычная', patch: { typography: { baseSize: 16, density: 'normal' } } },
          { label: '14px, компактная', patch: { typography: { baseSize: 14, density: 'compact' } } },
          { label: '18px, воздушная', patch: { typography: { baseSize: 18, density: 'airy' } } },
        ],
        skip: 'typography.baseSize',
      },
      {
        id: 'B3.5',
        prompt: 'Начертания заголовков: полужирные/жирные? Нужен ли uppercase или трекинг?',
        fields: ['typography.headingWeight', 'typography.headingTransform', 'typography.tracking'],
        skip: 'typography.headingWeight',
      },
    ],
  },
  {
    id: 'B4',
    title: 'Форма и пространство',
    questions: [
      {
        id: 'B4.1',
        critical: true,
        prompt: 'Скругления: острые, умеренные, мягкие или пилюли?',
        fields: ['shape.radiusStyle', 'shape.radius'],
        options: [
          { label: 'Острые (0–2px)', patch: { shape: { radiusStyle: 'sharp', radius: '0.125rem' } } },
          { label: 'Умеренные (6–8px)', patch: { shape: { radiusStyle: 'moderate', radius: '0.5rem' } } },
          { label: 'Мягкие (12–16px)', patch: { shape: { radiusStyle: 'soft', radius: '0.875rem' } } },
          { label: 'Пилюли', patch: { shape: { radiusStyle: 'pill' } } },
        ],
        skip: 'shape.radiusStyle',
      },
      {
        id: 'B4.2',
        prompt: 'Шаг сетки отступов: 4px или 8px?',
        fields: ['shape.spacingStep'],
        options: [
          { label: '4px', patch: { shape: { spacingStep: 4 } } },
          { label: '8px', patch: { shape: { spacingStep: 8 } } },
        ],
        skip: 'shape.spacingStep',
      },
      {
        id: 'B4.3',
        prompt: 'Тени: без теней, лёгкие, выраженные или цветные?',
        fields: ['shape.shadow'],
        options: [
          { label: 'Без теней', patch: { shape: { shadow: 'none' } } },
          { label: 'Лёгкие', patch: { shape: { shadow: 'soft' } } },
          { label: 'Выраженные', patch: { shape: { shadow: 'strong' } } },
          { label: 'Цветные', patch: { shape: { shadow: 'colored' } } },
        ],
        skip: 'shape.shadow',
      },
      {
        id: 'B4.4',
        prompt: 'Обводки: тонкие 1px, без обводок или заметные 2px?',
        fields: ['shape.border'],
        options: [
          { label: 'Тонкие 1px', patch: { shape: { border: 'thin' } } },
          { label: 'Без обводок', patch: { shape: { border: 'none' } } },
          { label: 'Заметные 2px', patch: { shape: { border: 'bold' } } },
        ],
        skip: 'shape.border',
      },
    ],
  },
  {
    id: 'B5',
    title: 'Кнопки',
    questions: [
      {
        id: 'B5.1',
        prompt: 'Какие варианты кнопок нужны? (default, secondary, outline, ghost, link, destructive, свои)',
        fields: ['button.variants'],
        skip: 'button.variants',
      },
      {
        id: 'B5.2',
        prompt: 'Размеры кнопок: sm / md / lg / icon. Нужен ли xl?',
        fields: ['button.sizes'],
        options: [
          { label: 'sm, md, lg, icon', patch: { button: { sizes: ['sm', 'md', 'lg', 'icon'] } } },
          { label: '+ xl', patch: { button: { sizes: ['sm', 'md', 'lg', 'xl', 'icon'] } } },
        ],
        skip: 'button.sizes',
      },
      {
        id: 'B5.3',
        prompt: 'Нужны состояния загрузки (спиннер), иконки слева/справа, кнопка во всю ширину?',
        fields: ['button.loading', 'button.icons', 'button.fullWidth'],
        skip: 'button.loading',
      },
      {
        id: 'B5.4',
        prompt: 'Эффект при наведении: затемнение, подъём с тенью, сдвиг или без анимаций?',
        fields: ['button.motion'],
        options: [
          { label: 'Затемнение', patch: { button: { motion: 'darken' } } },
          { label: 'Подъём с тенью', patch: { button: { motion: 'lift' } } },
          { label: 'Сдвиг', patch: { button: { motion: 'shift' } } },
          { label: 'Без анимаций', patch: { button: { motion: 'none' } } },
        ],
        skip: 'button.motion',
      },
    ],
  },
  {
    id: 'B6',
    title: 'Поля ввода',
    questions: [
      {
        id: 'B6.1',
        prompt: 'Стиль полей: с обводкой, с заливкой или только нижняя линия?',
        fields: ['input.style'],
        options: [
          { label: 'С обводкой', patch: { input: { style: 'outline' } } },
          { label: 'С заливкой', patch: { input: { style: 'filled' } } },
          { label: 'Только нижняя линия', patch: { input: { style: 'underline' } } },
        ],
        skip: 'input.style',
      },
      {
        id: 'B6.2',
        prompt: 'Нужны label, helper text, сообщение об ошибке, иконки/префиксы, счётчик символов?',
        fields: ['input.features'],
        skip: 'input.features',
      },
      {
        id: 'B6.3',
        prompt: 'Какие ещё поля нужны: Textarea, Select, Checkbox, Switch, Radio?',
        fields: ['input.extraFields'],
        skip: 'input.extraFields',
      },
    ],
  },
  {
    id: 'B7',
    title: 'Карточки',
    questions: [
      {
        id: 'B7.1',
        prompt: 'Стиль карточек: с обводкой, с тенью, с заливкой или «стекло»?',
        fields: ['card.style'],
        options: [
          { label: 'Обводка', patch: { card: { style: 'outline' } } },
          { label: 'Тень', patch: { card: { style: 'shadow' } } },
          { label: 'Заливка', patch: { card: { style: 'filled' } } },
          { label: 'Стекло', patch: { card: { style: 'glass' } } },
        ],
        skip: 'card.style',
      },
      {
        id: 'B7.2',
        prompt: 'Нужны варианты: обычная, интерактивная (hover), выделенная, медиа-карточка с картинкой?',
        fields: ['card.variants'],
        skip: 'card.variants',
      },
      {
        id: 'B7.3',
        prompt: 'Внутренние отступы карточки: компактные, обычные или просторные?',
        fields: ['card.padding'],
        options: [
          { label: 'Компактные', patch: { card: { padding: 'compact' } } },
          { label: 'Обычные', patch: { card: { padding: 'normal' } } },
          { label: 'Просторные', patch: { card: { padding: 'spacious' } } },
        ],
        skip: 'card.padding',
      },
    ],
  },
  {
    id: 'B8',
    title: 'Тон, движение, доступность',
    questions: [
      {
        id: 'B8.1',
        prompt: 'Анимации: минимальные, умеренные или выразительные? Соблюдать prefers-reduced-motion?',
        fields: ['motion.level', 'motion.reducedMotion'],
        options: [
          { label: 'Минимальные', patch: { motion: { level: 'minimal', reducedMotion: true } } },
          { label: 'Умеренные', patch: { motion: { level: 'moderate', reducedMotion: true } } },
          { label: 'Выразительные', patch: { motion: { level: 'expressive', reducedMotion: true } } },
        ],
        skip: 'motion.level',
      },
      {
        id: 'B8.2',
        prompt: 'Уровень доступности: WCAG AA (по умолчанию) или AAA?',
        fields: ['a11y.level'],
        options: [
          { label: 'AA', patch: { a11y: { level: 'AA' } } },
          { label: 'AAA', patch: { a11y: { level: 'AAA' } } },
        ],
        skip: 'a11y.level',
      },
      {
        id: 'B8.3',
        prompt: 'Иконки: lucide-react (по умолчанию) или свой набор?',
        fields: ['icons'],
        skip: 'icons',
      },
    ],
  },
  {
    id: 'B9',
    title: 'Техника',
    questions: [
      {
        id: 'B9.1',
        prompt: 'Стек: Next.js (App Router) или Vite + React? TypeScript по умолчанию.',
        fields: ['tech.framework'],
        options: [
          { label: 'Vite + React', patch: { tech: { framework: 'vite' } } },
          { label: 'Next.js', patch: { tech: { framework: 'next' } } },
        ],
        skip: 'tech.framework',
      },
      {
        id: 'B9.2',
        prompt: 'Версия Tailwind: v4 (по умолчанию) или v3?',
        fields: ['tech.tailwind'],
        options: [
          { label: 'Tailwind v4', patch: { tech: { tailwind: 4 } } },
          { label: 'Tailwind v3', patch: { tech: { tailwind: 3 } } },
        ],
        skip: 'tech.tailwind',
      },
      {
        id: 'B9.3',
        prompt: 'Нужен префикс компонентов (например AcmeButton) или стандартные имена?',
        fields: ['tech.prefix'],
        skip: 'tech.prefix',
      },
      {
        id: 'B9.4',
        prompt: 'Нужна страница-витрина /design-system? Storybook-истории?',
        fields: ['tech.showcase', 'tech.storybook'],
        skip: 'tech.showcase',
      },
    ],
  },
  {
    id: 'R',
    title: 'Дополнительные компоненты',
    refinement: true,
    questions: [
      {
        id: 'R.1',
        prompt: 'Нужны дополнительные компоненты? (Badge, Alert, Dialog, Tabs, Toast, Avatar, Select, Checkbox, Switch, Tooltip — перечислите через запятую или «нет»)',
        fields: ['extraComponents'],
        skip: 'extraComponents',
      },
      {
        id: 'R.2',
        prompt: 'Остались детали брендбука, которые важно учесть? (логотип, иконки, особые правила) Или напишите «всё хватит», чтобы перейти к генерации.',
        fields: ['brand.notes'],
        skip: 'brand.notes',
      },
    ],
  },
];

const BLOCK_MAP = new Map(BLOCKS.map((b, i) => [b.id, { ...b, index: i + 1, total: BLOCKS.length }]));
const QUESTION_MAP = new Map(
  BLOCKS.flatMap((b) => b.questions.map((q, qi) => [q.id, { ...q, block: b.id, blockTitle: b.title, indexInBlock: qi + 1 }])),
);

function listBlocks() {
  return BLOCKS;
}

function listQuestions({ includeRefinement = true } = {}) {
  return BLOCKS.filter((b) => includeRefinement || !b.refinement).flatMap((b) =>
    b.questions.map((q) => ({ ...q, block: b.id, blockTitle: b.title })),
  );
}

function getQuestion(id) {
  return QUESTION_MAP.get(id) ?? null;
}

/** Все вопросы, которые ещё не answered и не skipped, в порядке следования. */
function pendingQuestions(state) {
  const done = new Set([...(state.answered ?? []), ...(state.skipped ?? [])]);
  return listQuestions().filter((q) => !done.has(q.id));
}

/** Следующий вопрос: сначала текущий блок, потом следующие по порядку. */
function nextQuestion(state) {
  const pending = pendingQuestions(state);
  if (!pending.length) return null;
  if (state.currentBlock) {
    const inBlock = pending.find((q) => q.block === state.currentBlock);
    if (inBlock) return inBlock;
  }
  return pending[0];
}

/**
 * Что спросить дальше — с учётом текущей фазы.
 * Возвращает { action, question?, block?, message }.
 */
function nextStep(state) {
  switch (state.phase) {
    case 'INIT':
      return {
        action: 'start',
        message: 'Интервью не начато. Покажи приветствие (references/interview.md → INIT) и задай первый вопрос.',
        question: getQuestion('B1.1'),
        block: 'B1',
      };
    case 'INTERVIEW': {
      const q = nextQuestion(state);
      if (!q) {
        return {
          action: 'finish',
          message: 'Все вопросы пройдены. Скажи пользователю, что можно написать «всё хватит» для генерации (или уточнить детали).',
        };
      }
      // В режиме block возвращаем весь текущий блок: агент задаёт 2–5 вопросов списком.
      if (state.mode === 'block') {
        const pending = pendingQuestions(state).filter((item) => item.block === q.block);
        return {
          action: 'ask-block',
          question: q,
          questions: pending,
          block: q.block,
          message: `Задай блок ${q.block} (${q.blockTitle}): вопросы ${pending.map((item) => item.id).join(', ')} списком.`,
        };
      }
      return { action: 'ask', question: q, block: q.block, message: `Задай вопрос ${q.id} (${q.block}: ${q.blockTitle}).` };
    }
    case 'SUMMARY':
      return { action: 'generate', message: 'Фаза SUMMARY: покажи бриф (brandbook brief), затем сразу переходи к генерации.' };
    case 'GENERATE':
      return { action: 'generate-files', message: 'Фаза GENERATE: собери файлы по references/templates.tokens.md и компонентам shadcn.' };
    case 'DONE':
    default:
      return { action: 'done', message: 'Генерация завершена. Принимай правки как обычные запросы.' };
  }
}

/** Прогресс: сколько вопросов закрыто. */
function stats(state) {
  const all = listQuestions();
  const answered = new Set(state.answered ?? []);
  const skipped = new Set(state.skipped ?? []);
  const assumed = new Set([
    ...(state.assumptions ?? []),
    ...all.filter((q) => skipped.has(q.id) && q.skip).map((q) => q.skip),
  ]);
  return {
    total: all.length,
    answered: all.filter((q) => answered.has(q.id)).length,
    skipped: all.filter((q) => skipped.has(q.id)).length,
    pending: all.filter((q) => !answered.has(q.id) && !skipped.has(q.id)).length,
    assumed: [...assumed],
    criticalPending: all.filter((q) => q.critical && !answered.has(q.id) && !skipped.has(q.id)).map((q) => q.id),
  };
}

/** Нормализация для стоп-фразы: нижний регистр, ё→е, без пунктуации/эмодзи. */
function normalizePhrase(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOP = 'все хватит';

/**
 * Стоп-фраза: сообщение равно фразе или начинается/заканчивается ею.
 * Хвостом считаем только «хвост» — ответ до/после не содержим, поэтому
 * возвращаем { matched, remainder } (remainder — текст без фразы).
 */
function detectStopPhrase(text) {
  const norm = normalizePhrase(text);
  if (!norm) return { matched: false, normalized: norm, remainder: '' };
  const words = norm.split(' ');
  const stopWords = STOP.split(' ');
  const starts = words.slice(0, 2).join(' ') === STOP;
  const ends = words.slice(-2).join(' ') === STOP;
  const equals = norm === STOP;
  if (!equals && !starts && !ends) return { matched: false, normalized: norm, remainder: norm };
  if (equals) return { matched: true, normalized: norm, remainder: '' };
  if (starts) return { matched: true, normalized: norm, remainder: words.slice(2).join(' ') };
  return { matched: true, normalized: norm, remainder: words.slice(0, -2).join(' ') };
}

/** Проверка стоп-фразы со стражей: «стоп», «хватит», «enough» — не стоп. */
function checkStopOrHint(text) {
  const res = detectStopPhrase(text);
  if (res.matched) return res;
  const norm = res.normalized;
  const nearMiss = ['хватит', 'все', 'стоп', 'enough', 'хватит вопросов'];
  if (nearMiss.includes(norm) || /^(все |)хватит|^стоп|^enough/.test(norm)) {
    return { ...res, hint: true };
  }
  return res;
}

module.exports = {
  BLOCKS,
  listBlocks,
  listQuestions,
  getQuestion,
  pendingQuestions,
  nextQuestion,
  nextStep,
  stats,
  normalizePhrase,
  detectStopPhrase,
  checkStopOrHint,
  STOP,
  blockTotal: BLOCKS.length,
  blockInfo: (id) => BLOCK_MAP.get(id) ?? null,
};
