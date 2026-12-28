# Запуск урока 10 модуля 03

Используйте Node.js 24. Для проверки production-сборки выполните команды из корня репозитория.

```sh
cd module-03-lesson-10-hydration
npm ci
npm run build
npm run start -- --hostname 127.0.0.1
```

Откройте [главную страницу с часами](http://127.0.0.1:3000/).

Для разработки после `npm ci` запустите `npm run dev -- --hostname 127.0.0.1`.
