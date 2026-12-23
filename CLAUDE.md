# Omni — Telegram Mini App

Каталог корисних інструментів (AI, DEV, DESIGN, FILES, GAMES) із власними збереженими категоріями.
Деплой: GitHub Pages (`https://AndryPopovych.github.io/Omni`), `base: '/Omni'` у `vite.config.ts`.

## Стек

- React 18 + TypeScript (strict) + Vite 6 (`@vitejs/plugin-react-swc`)
- Zustand 5 з `persist` (localStorage) — `src/store/*`
- Telegram Mini App SDK: `@tma.js/sdk-react` (ініціалізація в `src/init.ts`, мок середовища в `src/mockEnv.ts`)
- `@telegram-apps/telegram-ui` — тільки `AppRoot`-обгортка; власний UI пишемо самі
- Маршрутизація: `react-router-dom` 6, `HashRouter` (обов'язково для GitHub Pages)

## Пакетний менеджер: тільки npm

- Єдиний lock-файл — `package-lock.json`. **Не використовувати pnpm/yarn**, не створювати й не комітити `pnpm-lock.yaml` / `yarn.lock`.
- Встановлення: `npm ci` (чисте) або `npm install <pkg>` (додавання залежності — разом із оновленим `package-lock.json` в одному коміті).
- CI (`.github/workflows/github-pages-deploy.yml`) має використовувати той самий npm. Відомий борг: workflow ще на pnpm 8 і застарілому `pnpm-lock.yaml` — виправляється окремою задачею.

## Перевірка після кожної правки коду

```
npx tsc --noEmit
npm run build
```

Обидві команди мають проходити без помилок перед тим, як вважати задачу виконаною. `npm run lint` зараз зламаний (typed-правила без `parserOptions.project`) — не покладатися на нього, доки конфіг не виправлено.

## Дизайн-система: Neo-Brutalism (референс — «Omni main page»)

Усі значення — токени з `src/theme.css`. Компоненти не містять літеральних кольорів, товщин рамок, тіней чи радіусів.

- **Палітра акцентів** (друкарська, усі ≥6:1 з текстом `#111`): `--accent-yellow #FFE11B`, `--accent-amber #FFB703`, `--accent-red #FF5A5A`, `--accent-sky #79D2E6`, `--accent-green #6CC24A`, `--accent-teal #4CC9A6`, `--accent-blue #7C8CFF`, `--accent-pink #FF9AC8`. Ролі: `--accent-primary` (жовтий — основна дія, маркер), `--accent-danger` (червоний).
- **Поверхні й текст:** `--bg-main`, `--surface`, `--surface-sunken` (поля), `--surface-hover`, `--text-main`, `--text-muted`, `--text-placeholder`, `--border-main`, `--shadow-color`, `--overlay-bg`.
- **Рамки:** `--bw` = 2px (кнопки, поля, роздільники рядків), `--bw-strong` = 3px (панелі, модалки, шапка, колонка на десктопі).
- **Тіні — жорсткі, без блюру, за ієрархією:**
  - `--shadow-lg` 6px — контейнери: `.neo-panel`, модалка, колонка застосунку на десктопі;
  - `--shadow-md` 4px — основні дії (`.neo-btn.primary` / `.danger`) і плитки головної;
  - `--shadow-sm` 2px — іконкові кнопки шапки, компактна основна кнопка в рядку;
  - `--shadow-pressed` 1px + `--press-offset` на `:active`.
  - **Рядки списку (`.neo-list__row`) і другорядні кнопки тіні не мають** — інакше списки стають візуальним шумом.
- **Радіуси:** `--radius-lg` 18px (панелі, модалки, колонка), `--radius-md` 12px (кнопки, поля, плитки), `--radius-sm` 6px, `--radius-pill` (чипи).
- **Шрифти:** `--font-main` (Space Mono) — текст, `--font-logo` (VT323) — заголовки й логотип. Нових веб-шрифтів не додавати.

### Фон (адаптивний)
- Чистий CSS (`radial-gradient`), без зображень і без `background-attachment: fixed` (глючить в iOS WebView).
- **Мобільний / Telegram (< 560px):** колонка `.app-page` на весь екран — `--bg-main` + світлий растр `--pattern-dot` з кроком `--pattern-size` (контраст ~1.2:1, не заважає тексту).
- **Десктоп (≥ 560px):** `body` — щільніший растр `--desk-dot` на `--desk-bg` (у Default — амбер); колонка стає «телефоном»: 480px, `--bw-strong`, `--radius-lg`, `--shadow-lg`, відступ 24px.

### Маркер активного стану
- Утиліта `.neo-marker` — смуга-хайлайтер під нижніми ~42% тексту (`linear-gradient`), без тіні. Застосовується до заголовка розділу в `Header`, активної теми в Settings (разом з ✓ і `aria-checked`), логотипа OMNI; обраний колір у `ColorPicker` позначається смугою під свотчем.
- Колір: `--marker-lock` (мінімалістичні теми) → `--marker-color` елемента (акцент розділу, задається inline) → `--marker` (жовтий у Default).
- У мінімалістичних темах маркер **нейтрально-сірий, а не кольору тексту** (інакше перекриває літери): `#D9D9D9` у White Minimalism, `#4A4A4A` у Dark Minimalism.

## Теми

Тема зберігається в `useThemeStore` (`omni-theme-storage`) і виставляється як `data-theme` на `<html>`:

| Тема | `data-theme` | Суть |
|---|---|---|
| OMNI CLASSIC | `default` | Кремовий фон `#FDF3EA`, поверхні `#FFFBF5`, кольорові акценти, текст/рамки `#111`, жовтий маркер |
| WHITE MINIMALISM | `white-min` | Білий фон і поверхні, акценти вимкнені, рамки/тіні `#111`, маркер `#D9D9D9` |
| DARK MINIMALISM | `dark-min` | Фон `#0B0B0B`, поверхні `#1C1C1C`, акценти вимкнені, текст/рамки/тіні `#F5F5F5`, маркер `#4A4A4A` |

Правила:
- Теми реалізуються **тільки перевизначенням змінних** у `[data-theme='…']` у `src/theme.css`. Жодних стилів окремих компонентів під конкретну тему.
- Кольорові поверхні пишуться як `background-color: var(--tile, var(--accent))` (або `var(--tile, var(--accent-primary))`): у Default `--tile` не визначено, у мінімалістичних темах `--tile` = `var(--surface)`, і кольори зникають без жодних перевизначень. Елементи, що мусять зберегти колір (свотчі палітри, прев'ю тем), `--tile` не використовують.
- Контраст тексту на всіх поверхнях і акцентах — ≥4.5:1 у кожній темі. Будь-яка UI-правка перевіряється у всіх трьох темах і на ширинах ~390px і ~1280px.

## Архітектура стилів

- **Заборони:**
  - **0 нових `!important`**; жодних селекторів на кшталт `[data-theme] *` чи `[style*="…"]`;
  - **літеральні кольори — лише в `src/theme.css`** і в прев'ю тем у `src/pages/SettingsPage/SettingsPage.css` (ілюстрації конкретних тем);
  - не перевизначати `:root`-токени поза `theme.css` (`index.css` оголошує тільки шрифти).
- **Порядок підключення** (`src/index.tsx`): `telegram-ui` → компоненти → `theme.css` (токени) → `css/neo.css` (примітиви) → `index.css` (колонка, фон, головна).
- **Єдиний шар спільних стилів — `src/css/neo.css`:** `.neo-btn` (базова = secondary; варіанти `.primary`, `.danger`, `.neo-btn--sm`, `.neo-btn--block`), `.neo-btn-icon` (`.primary`, `.danger`), `.neo-panel`, `.neo-list` / `.neo-list__row` / `.neo-list__row--action` / `.neo-list--framed`, `.neo-list__title`, `.neo-swatch`, `.neo-chip`, `.neo-marker`, `.empty-state`. Варіанти — тільки складеними селекторами (`.neo-btn.primary`), щоб не залежати від порядку CSS.
- Колонка й вміст сторінки — спільні класи `.app-page` і `.page-content` з `src/index.css`. Списки на сторінках — `.neo-panel > .neo-list`; `ToolCard` рендерить рядок `.neo-list__row` і має жити всередині такого списку.
- CSS компонентів (`Modal.css`, `Field.css`, `ColorPicker.css`, `Header.css`, `MenuCard.css`, `ToolCard.css`, `SettingsPage.css`) — лише специфічна для компонента розкладка. Окремих CSS-файлів у `SavedPage`, `SectionPage` і `SaveToCategoryModal` більше немає (видалені при редизайні) — не відтворювати їх і не копіювати примітиви в CSS сторінок.
- **Акценти:** колір передається inline як `style={{ '--accent': accentVar(color) }}` (маркер — `'--marker-color'`; типи — `src/types/css.d.ts`). `accentVar` з `src/theme/accents.ts` зіставляє і нові hex, і старі неонові (`#2BD2FF`, `#FF4D4D`, `#4DFFB8`, `#7A4DFF`, `#FFA64D`, `#FFFF4D`, `#FF4DF0`, `#A6FF4D`) зі змінними палітри — це міграція **лише відображення**: збережені в `omni-saved-storage` кольори не переписуються. Нові кольори категорій — з `CATEGORY_COLORS` (`src/data/categoryColors.ts`).
- **Висота і safe area:** не використовувати `100vh`. Висота — `--app-height` (= `var(--tg-viewport-stable-height, 100dvh)`; змінні створює `viewport.bindCssVars()` у `src/init.ts`), відступи — `--safe-top` / `--safe-bottom` (сума `--tg-viewport-safe-area-inset-*` і `--tg-viewport-content-safe-area-inset-*`).

## Архітектура

- **Модальні вікна — тільки через спільні компоненти** (`Modal` + спільні форми, напр. форма «назва + колір» категорії). Не копіювати розмітку overlay/modal і масив кольорів між сторінками. Стан модалки на сторінці — одне значення (discriminated union), а не набір булевих прапорців.
- **Без `any`** (і без `as any`). Типи даних — з одного джерела; не дублювати інтерфейси інструмента/категорії між store, data і компонентами.
- Логіка зміни даних — у діях Zustand-стору (атомарно, одним `set`), а не послідовністю викликів у компоненті. Зміна схеми persisted-стану — тільки з `version` + `migrate`.
- Сайд-ефекти DOM (застосування теми тощо) — в одному місці на рівні застосунку, не в окремих сторінках.
- Зовнішні посилання в Telegram відкривати через `openLink` з SDK.
- Імпорти — через аліас `@/` (див. `tsconfig.json`).

## Межі змін

Змінювати лише файли, що стосуються поточної задачі. Без попутних рефакторингів, перейменувань чи «прибирання» в інших файлах без окремого запиту.
