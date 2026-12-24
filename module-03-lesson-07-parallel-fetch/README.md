# Запуск урока 07 модуля 03

Используйте Node.js 24.

## Локальный API

В первом терминале из корня репозитория запустите стенд и оставьте его работать.

```powershell
cd course-api-stand
npm ci
npm start
```

## Next.js

Создайте `.env.local` в папке `module-03-lesson-07-parallel-fetch`.

```env
COURSE_API_URL=http://127.0.0.1:3001
```

Во втором терминале из корня репозитория выполните команды для production-запуска.

```powershell
cd module-03-lesson-07-parallel-fetch
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3002
```

Откройте каталог с [параллельной](http://127.0.0.1:3002/catalog?strategy=parallel)
или [последовательной](http://127.0.0.1:3002/catalog?strategy=sequential) загрузкой.
