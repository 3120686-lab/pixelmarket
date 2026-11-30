# PixelMarket — лабораторная работа №25

Вариант 3. Валюкевич В. О., группа 310102.

React-приложение перенесено на Next.js Pages Router. Каталог рендерится на сервере при каждом запросе; страницы товаров генерируются во время сборки. Сохранены React Bootstrap, SVG-ассеты и Redux-корзина.

## Установка и production-запуск

Нужны Node.js 24.x и npm.

```bash
npm ci
npm run build
npm run start
```

Откройте http://localhost:3000/products. Главный адрес `/` перенаправляет на `/products`. Остановка сервера: Ctrl+C.

Для разработки: `npm run dev`. Проверять отличие SSG от SSR следует в production после сборки: dev-режим пересоздает страницы для разработки.

Получение из GitHub:

```bash
git clone https://github.com/3120686-lab/pixelmarket.git
cd pixelmarket/lab25-nextjs
npm ci
npm run build
npm run start
```

## Создание проекта

```bash
npx create-next-app@latest pixelmarket-next --js --no-tailwind --no-eslint --no-app --no-src-dir --use-npm --import-alias '@/*' --disable-git --yes
```

Используется каталог `pages`, а не App Router, чтобы реализовать требуемые getServerSideProps, getStaticProps и getStaticPaths. Сборка использует Webpack, число build workers ограничено одним для воспроизводимого локального запуска. Компоненты интерфейса находятся в `components`.

## Страницы

| Маршрут       | Файл                                   | Стратегия                                                               |
| ------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| /products     | pages/products/index.js                | SSR: getServerSideProps, новые generatedAt и requestId на каждый запрос |
| /products/1   | pages/products/[id].js                 | SSG: getStaticProps, путь задан getStaticPaths                          |
| /products/2   | pages/products/[id].js                 | SSG                                                                     |
| /products/3   | pages/products/[id].js                 | SSG                                                                     |
| /products/999 | Динамический маршрут с fallback: false | 404                                                                     |

SSR возвращает текущий снимок mock-каталога с ценой и количеством доступных лицензий, метку времени и уникальный ID запроса. Заголовок Cache-Control: private, no-store исключает кэширование каталога. Функции получения данных находятся в `lib/products.js`.

SSG возвращает товар и `builtAt`, рассчитанный во время `next build`. `getStaticPaths` перечисляет ID 1, 2 и 3 и задает `fallback: false`. Параметр revalidate не установлен: HTML сохраняется до следующей сборки. Цены и наличие на странице товара являются снимком на момент сборки; для актуального списка используется SSR-каталог. Данные учебные, внешнее API для запуска не требуется.

## Навигация и корзина

Переходы в каталог и на страницы товаров выполняются через `next/link`. В `_app.js` store создается фабрикой `createAppStore` через useRef: отдельный экземпляр на серверный рендер и устойчивый экземпляр при клиентской навигации. Серверные запросы не используют общую изменяемую корзину. После перезагрузки корзина очищается.

Товары с нулевым остатком не добавляются в корзину. Заголовок title и meta description формируются через next/head. Исходный HTML содержит заголовок, описание, цены и наличие до выполнения клиентского JavaScript.

## Проверка SSR и SSG

После `npm run build` таблица маршрутов показывает `/products` как Dynamic (ƒ), а `/products/1`, `/products/2`, `/products/3` как SSG (●). В `.next/server/pages/products/` появляются три HTML-файла.

В отдельном терминале при работающем production-сервере:

```bash
npm run verify:rendering
npm test
```

Проверка выполняет HTTP-запросы и сравнивает generatedAt/requestId у каталога, неизменность HTML и builtAt у трех страниц товаров и ответ 404 для отсутствующего ID. `npm test` проверяет Redux-корзину.

В браузере откройте `view-source:http://localhost:3000/products` и `view-source:http://localhost:3000/products/1`. Включите Line wrap. В исходнике видны h1, цена, текст наличия и сериализованные данные **NEXT_DATA**. Для SSR новые запросы имеют разные generatedAt, для SSG builtAt остается неизменным.

Проверены production-сборка, запуск, HTML-ответы, клиентская навигация с сохранением корзины и мобильная ширина 390 px. Ошибок приложения в браузере не обнаружено.

## Структура

- `pages/_app.js` — Provider и глобальный CSS.
- `pages/_document.js` — HTML-документ и favicon.
- `pages/products/index.js` — SSR-каталог.
- `pages/products/[id].js` — SSG-страница товара.
- `components/` — перенесенные React-компоненты и PurchasePanel.
- `store/` — Redux-корзина и тесты.
- `lib/products.js` — mock-данные.
- `public/images/`, `public/icons/` — SVG-ассеты.
- `scripts/verify-rendering.mjs` — проверка HTTP-рендеринга.

## Документация

- [getServerSideProps](https://nextjs.org/docs/pages/api-reference/functions/get-server-side-props)
- [getStaticProps](https://nextjs.org/docs/pages/api-reference/functions/get-static-props)
- [getStaticPaths](https://nextjs.org/docs/pages/api-reference/functions/get-static-paths)
