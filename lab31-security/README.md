# PixelMarket — ЛР №31

Вариант 3. Защита ввода и отображения отзывов в Express и MongoDB.

Требуются Node.js 24 и npm. Запуск из этой папки:

```bash
npm ci
cp .env.example .env
npm start
```

Укажите `MONGODB_URI` в .env и запустите MongoDB. Альтернативный режим `npm run dev:local` запускает локальный процесс MongoDB и сохраняет данные в .data.

Добавьте учебный товар, если база пуста:

```bash
curl -X POST http://localhost:3000/api/products \
  -H 'Content-Type: application/json' \
  -d '{"name":"Landing Page Template","price":18}'
```

Откройте http://localhost:3000/, выберите товар и отправьте отзыв. GET и POST `/api/products/:id/reviews` читают и создают отзывы. POST принимает `{"text":"Useful template"}`. CRUD товаров сохранен.

Перед сохранением sanitize-html удаляет теги и атрибуты. Пустой и слишком длинный текст отклоняется. В интерфейсе текст задается через textContent. Helmet добавляет CSP с `script-src 'self'`, запрещает inline-обработчики через `script-src-attr 'none'` и добавляет заголовки X-Content-Type-Options, X-Frame-Options и Strict-Transport-Security. Для локального HTTP отключена директива upgrade-insecure-requests. HSTS применяется браузерами при HTTPS.

`npm test` выполняет интеграционные проверки с отдельной базой MongoDB, проверяет хранение обычного текста, отклонение неверных данных и заголовки HTTP. Для ручной проверки введите безопасную разметку `<strong>Useful template</strong>` и убедитесь, что сохраняется текст Useful template. Заголовки можно увидеть в браузере через DevTools → Network → запрос документа → Headers.
