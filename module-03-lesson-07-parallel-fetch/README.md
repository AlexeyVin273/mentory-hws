# Запуск урока 06 модуля 03

Используйте Node.js 24. В проекте зафиксирован Next.js 16.5.1 с `cacheComponents: false`.

## Локальный API

В первом терминале из корня репозитория запустите стенд и оставьте его работать.

```powershell
cd course-api-stand
npm ci
npm start
```

## Next.js

Создайте `.env.local` в папке `module-03-lesson-06-server-fetch`.

```env
COURSE_API_URL=http://127.0.0.1:3001
```

Эту переменную читает сервер Next.js.

Во втором терминале из корня репозитория выполните команды для production-запуска.

```powershell
cd module-03-lesson-06-server-fetch
npm ci
npm run build
npm run start -- --hostname 127.0.0.1
```

Откройте [каталог](http://127.0.0.1:3000/catalog).
Для разработки можно запустить `npm run dev -- --hostname 127.0.0.1`.
