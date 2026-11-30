# PixelMarket — лабораторная работа №28

Вариант 3. Валюкевич В. О., группа 310102.

REST API товаров на Node.js, Express и Mongoose. Данные хранятся в MongoDB, маршруты отделены от контроллеров, модели и конфигурации.

## Установка

Нужны Node.js 24.x и npm. Для обычного запуска также нужна локальная MongoDB или строка подключения MongoDB Atlas.

```bash
npm ci
cp .env.example .env
```

В PowerShell вместо cp можно использовать `Copy-Item .env.example .env`.

В `.env`:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/pixelmarket
```

Для Atlas замените MONGODB_URI своей строкой подключения. `.env` исключен из Git; пример находится в `.env.example`.

```bash
npm run dev
```

Обычный запуск без nodemon: `npm start`. Проверка доступности: http://localhost:3000/health. Сервер начинает принимать запросы после успешного подключения к базе. Остановка: Ctrl+C.

Получение проекта:

```bash
git clone https://github.com/3120686-lab/pixelmarket.git
cd pixelmarket/lab28-api
npm ci
```

## Локальный режим без отдельной установки MongoDB

```bash
npm run dev:local
```

Скрипт запускает настоящий процесс mongod 7.0.24 через mongodb-memory-server и Express на порту 3000. При первом запуске загружается официальный бинарный файл MongoDB (требуется интернет). Рабочие данные записываются в `.data/mongodb`, которая исключена из Git. Этот режим не использует массив вместо базы и не эмулирует MongoDB-запросы.

Для подключения к собственной локальной MongoDB или Atlas используйте `npm start`/`npm run dev` с MONGODB_URI из `.env`.

## Модель Product

| Поле                  | Тип      | Ограничения                                                  |
| --------------------- | -------- | ------------------------------------------------------------ |
| name                  | String   | Обязательное, trim, 1–120 символов                           |
| price                 | Number   | Обязательное, >= 0                                           |
| imageUrl              | String   | Необязательное, до 2048 символов, по умолчанию пустая строка |
| _id                   | ObjectId | Генерируется MongoDB                                         |
| createdAt / updatedAt | Date     | Генерируются Mongoose timestamps                             |

POST и PUT принимают только name, price и imageUrl. PUT заменяет редактируемые поля товара целиком: name и price обязательны. Клиент не может менять _id или timestamps. Валидация Mongoose дополнена проверкой JSON-тела и типов.

## Эндпоинты

| Метод  | URL               | Назначение        | Успех                                               |
| ------ | ----------------- | ----------------- | --------------------------------------------------- |
| GET    | /api/products     | Список товаров    | 200, `{ data: [...] }`                              |
| GET    | /api/products/:id | Товар по ObjectId | 200, `{ data: {...} }`                              |
| POST   | /api/products     | Создать товар     | 201, `{ data: {...} }` и Location                   |
| PUT    | /api/products/:id | Обновить товар    | 200, `{ data: {...} }`                              |
| DELETE | /api/products/:id | Удалить товар     | 200, `{ message: "Product deleted", data: { id } }` |

Тело POST/PUT:

```json
{
  "name": "UI Icon Pack",
  "price": 24.9,
  "imageUrl": "/images/icons.svg"
}
```

Ошибки имеют вид `{ error: { message } }`: 400 — неверный JSON, тело, типы или формат ID; 404 — товар/маршрут не найден; 500 — внутренняя ошибка. На уровне модели используются required/min/maxlength, при обновлении включены runValidators и returnDocument: after. В асинхронных контроллерах используются async/await и try/catch, ошибки передаются в общее middleware.

## Postman

1. Запустите API с подключенной MongoDB.
2. Импортируйте `postman/PixelMarket.postman_collection.json` в Postman.
3. Укажите baseUrl = `http://127.0.0.1:3000` в переменных коллекции.
4. Запустите коллекцию целиком: созданный productId автоматически используется в GET/PUT/DELETE.

В коллекции 9 запросов и 14 assertions: создание, список, чтение по ID, обновление, удаление и случаи 400/404. Товар создается первым запросом и удаляется пятым.

## Автоматическая проверка и HTML-отчет

```bash
npm test
npm run test:postman
```

`npm test` запускает 7 интеграционных проверок с отдельным реальным процессом MongoDB: CRUD, повторное подключение Mongoose, ошибки 400/404, контролируемая ошибка 500. Пользовательская база из .env в тестах не используется.

`test:postman` запускает временную MongoDB, API и коллекцию Postman через Newman. Генерируются `reports/newman.html`, `reports/newman.json`, `reports/result.json`; после прогона API и тестовая БД останавливаются. Во время этой команды порт 3000 должен быть свободен. HTML-отчет показывает метод, URL, статус, тела запросов/ответов и assertions. Это отчет Newman, не окно графического клиента Postman.

Пройдено 7 интеграционных проверок; коллекция: 9 запросов, 14 assertions, 0 failures. Ответы содержат реальные ObjectId и timestamps MongoDB/Mongoose.

## Структура

- `src/server.js` — dotenv, подключение и запуск сервера.
- `src/app.js` — Express, JSON, маршруты и middleware.
- `src/config/database.js` — Mongoose connect/disconnect.
- `src/models/Product.js` — схема и модель.
- `src/routes/products.js` — маршруты.
- `src/controllers/productsController.js` — CRUD.
- `src/middleware/` — валидация и обработка ошибок.
- `postman/` — коллекция запросов.
- `test/` — интеграционные проверки.
- `scripts/` — локальный mongod и запуск коллекции.

## Документация

- [Express routing](https://expressjs.com/en/guide/routing.html)
- [Mongoose validation](https://mongoosejs.com/docs/validation.html)
- [Newman](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/)
