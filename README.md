# Mentory Homeworks

Учебные задания по React, TypeScript и Next.js.

- `template/` — стартовый проект; инструкция по запуску и копированию внутри.
- `module-01-lesson-01-render-counter/` — пример папки урока.

Уроки на Vite создаются копированием `template` без `node_modules` и `dist`.
`AGENTS.md` переносится вместе с шаблоном. Учебный код пишется вручную.
Все npm-команды выполняются внутри конкретного проекта, например `template`.

## Каталог заданий на GitHub Pages

После успешной публикации каталог доступен по адресу:
https://AlexeyVin273.github.io/mentory-hws/

У каждого опубликованного урока есть постоянная ссылка.

- https://AlexeyVin273.github.io/mentory-hws/module-01-lesson-01-render-counter/
- https://AlexeyVin273.github.io/mentory-hws/module-02-lesson-01-props-and-state/

Workflow `.github/workflows/deploy.yml` при push в `main` собирает папки
вида `module-XX-lesson-YY-название` и добавляет их в каталог. Для сборки
нужны `package.json` с командой `build` и `package-lock.json`. Скрипт
`scripts/build-pages.mjs` использует обычную сборку для Vite и статический
экспорт для Next.js.

[Модуль 03, урок 02](module-03-lesson-02-dynamic-card/README.md) исключён из
сборки GitHub Pages. Для проверки искусственного сбоя и повторного запроса
ему нужен локальный сервер Next.js. Урок 01 модуля 03 публикуется через
статический экспорт.

Сборка всего сайта из корня репозитория (Node.js 24):

```sh
node scripts/build-pages.mjs --install
```

Команда устанавливает зависимости уроков для публикации через `npm ci`,
собирает их и создаёт общий `dist/`.
Если зависимости уже установлены, можно запускать без `--install`.
Открывать результат нужно через статический HTTP-сервер с корнем `dist/`.
Если сборка одного из публикуемых уроков завершается ошибкой, публикация
останавливается. На GitHub Pages остаётся предыдущая успешная версия сайта.

## Подключение GitHub

Создай пустой публичный репозиторий `mentory-hws`, без автоматически
добавленных README, .gitignore и лицензии. Из корня этой папки выполни:

```sh
git remote add origin https://github.com/YOUR_USERNAME/mentory-hws.git
git push -u origin main
```

Замени `YOUR_USERNAME` своим логином. Если используешь GitHub CLI и он
сообщает о недействительном токене, сначала выполни `gh auth login -h github.com`.
