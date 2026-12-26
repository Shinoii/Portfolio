# Портфолио Константина Григорьева

Статический сайт-портфолио на Vue 3, TypeScript, Vite, SCSS и GSAP. Подготовлен для публикации на GitHub Pages.

## Требования

- Node.js 22 или новее
- npm

## Локальный запуск

```bash
npm install
npm run dev
```

Vite выведет локальный адрес в терминал.

## Production build

```bash
npm run build
npm run preview
```

## Публикация на GitHub Pages

1. Создай репозиторий на GitHub и загрузи в него содержимое этой папки.
2. Ветка по умолчанию должна называться `main`.
3. Открой **Settings → Pages**.
4. В блоке **Build and deployment** выбери **GitHub Actions**.
5. Сделай `git push` в `main`. Workflow из `.github/workflows/deploy.yml` соберёт и опубликует сайт.

Vite автоматически определяет имя репозитория в GitHub Actions и устанавливает правильный `base` для URL вида `https://shinoii.github.io/<repository>/`. Для репозитория `Shinoii.github.io` используется корневой путь.

## Что персонализировать

Открой `src/App.vue` и найди значения в блоке `<script setup>`:

```ts
const githubUrl = 'https://github.com/Shinoii'
const email = 'YOUR_EMAIL@example.com' // Замени на свой email
const telegramUrl = '' // Добавь ссылку на Telegram
```

Секция проектов намеренно не содержит вымышленных кейсов. Когда проекты будут готовы, замени блок «Практика в процессе» реальными карточками с кратким описанием, стеком, GitHub и Live Demo.

Также проверь текст самопрезентации, навыки и статус доступности перед публичной публикацией.
