# Figma: брендбук → токены

Один раз на «новое полотно»: пользователь присылает ссылку на Figma-файл,
агент импортирует **переменные** (Figma Variables), остальное добирает интервью.

## Что нужно от пользователя

1. Ссылка: `https://figma.com/file/<fileKey>/<name>` (или `/design/<fileKey>/…`).
2. Переменные в файле должны быть опубликованы (или локальные) и названы по правилам ниже.
3. Токен доступа Figma с scope `file_variables:read`:
   Figma → Settings → Security → Personal access tokens.

Токен передаётся **только через переменную окружения**:

```bash
export BRANDBOOK_FIGMA_TOKEN=figd_...
npx trikern-brandbook import figma --file <fileKey>
```

Не просите токен в чат и не записывайте его в файлы репозитория. Если токен
не задан — скажите пользователю, что это нужно сделать, и предложите пока
ввести 3–5 ключевых цветов руками (`brandbook answer B2.1 …`).

## Правила имён переменных

| Переменная Figma | Поле брифа |
|---|---|
| `color/primary` | `color.primary` |
| `color/secondary`, `color/accent` | `color.secondary`, `color.accent` |
| `color/brand/500 … 900` | шкала (используется 600 как primary, если есть) |
| `color/semantic/success` (warning/destructive/info) | `color.semantic.*` |
| `color/neutral/*` | нейтральная шкала (для справки) |
| `radius` (FLOAT) | `shape.radius` → `8px` |
| `typography/heading`, `typography/body`, `typography/mono` (STRING) | `typography.*` |

Остальные переменные попадают в отчёт «пропущено» — покажите пользователю первые 10.
Если имена не по правилам — предложите переименовать в Figma или ввести значения вручную.

## Процесс

1. `npx trikern-brandbook import figma --file <key>` — предпросмотр: что распознано, что пропущено.
2. Сверьте с брендбуком, уточните спорные пары (контраст primary/foreground — CLI
   предупредит).
3. `npx trikern-brandbook import figma --file <key> --apply` — записать в `.brandbook/brief.json`.
4. Продолжайте интервью с `brandbook next`: спросятся только незаполненные поля.

## Ограничения

- Импортируются только переменные; стили текста, компоненты, автолейауты и
  прототипы — нет.
- Алиасы переменных (VARIABLE_ALIAS) могут не разрешиться: в таком случае
  переменная попадёт в «пропущено» с пояснением. Это нормально — задайте
  значение вручную.
- Лимиты Figma: 429 → подождите и повторите, не спамьте запросами.

## Без токена (ручной путь)

Пользователь присылает скриншот/список: `#2F6B3B primary, #E9A23B accent, шрифт Manrope`.
Тогда:

```bash
brandbook answer B2.1 "#2F6B3B, #E9A23B"
brandbook answer B3.1 "Manrope"
```

и т. д. — это ничем не хуже, просто дольше.
