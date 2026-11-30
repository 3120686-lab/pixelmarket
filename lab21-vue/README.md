# PixelMarket — лабораторная работа № 21

Вариант 3: интернет-магазин цифровых товаров на Vue.js. Выполнил: Валюкевич В. О., группа 310102.

## Запуск

Нужны Node.js 24.x и npm.

```bash
npm ci
npm run dev
```

Откройте адрес, который Vite выводит в терминале (обычно http://localhost:5173). Остановка сервера: Ctrl+C.

```bash
npm run build
npm run preview
```

Production-сборка находится в `dist`; `preview` запускает ее локальный просмотр.

## Получение из репозитория

```bash
git clone https://github.com/3120686-lab/pixelmarket.git
cd pixelmarket/lab21-vue
npm ci
npm run dev
```

Команды следует выполнять из `lab21-vue`, где находится `package.json`.

## Создание проекта

```bash
npm create vite@latest pixelmarket-vue -- --template vue
cd pixelmarket-vue
npm install
```

Однофайловые компоненты написаны с Options API: состояние определено функцией `data()`, вычисляемые значения — в `computed`, обработчики — в `methods`. Входные `props` имеют типы и обязательность, пользовательские события объявлены в `emits` и отправляются через `this.$emit()`.

## Компоненты

| Компонент        | Props                                | Реактивные данные                        | События и методы                                                                      |
| ---------------- | ------------------------------------ | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| App.vue          | Нет                                  | products, cartItems, lastAdded, cartIcon | addToCart, removeFromCart, clearCart; computed cartCount                              |
| ProductList.vue  | products: Array, required            | searchQuery                              | forwardAddToCart → add-to-cart; computed filteredProducts                             |
| ProductCard.vue  | product: Object, required, validator | quantity, starIcon                       | changeQuantity, addToCart → add-to-cart с данными товара и quantity                   |
| ShoppingCart.vue | items: Array, required               | isExpanded                               | removeItem → remove, clearCart → clear, toggleExpanded; computed total, totalQuantity |

Поток данных: `App → ProductList → ProductCard` через props. Событие `add-to-cart` передает товар в App; массив `cartItems` передается в ShoppingCart. Дочерние компоненты не изменяют props. Повторное добавление увеличивает количество существующей строки корзины. Удаление и очистка выполняются родительским компонентом по событиям корзины.

## Директивы и оформление

- `v-for` и уникальные `:key` используются для товаров, звезд рейтинга и строк корзины.
- `v-model.trim` связывает поисковый запрос с полем поиска, `computed` фильтрует товары.
- `v-model.number` связывает количество с числовым полем формы; допустимо целое число 1–99.
- `v-if` / `v-else` отображают список или отсутствие результатов, пустую или заполненную корзину. `v-if` также управляет счетчиком и раскрытием корзины.
- `:src`, `:alt`, `:disabled`, `:aria-label` задают атрибуты; `@click`, `@submit.prevent`, `@add-to-cart` обрабатывают события.
- Стили компонентов заключены в `<style scoped>`. Фон #F5F7FA, основной цвет #6C5CE7, сетка карточек и ассеты соответствуют оформлению PixelMarket.
- JPEG и SVG хранятся в `src/assets` и импортируются в JavaScript/SFC. Inter используется при наличии в системе, иначе Arial.

## Структура

- `src/main.js` — создание экземпляра приложения через createApp и mount.
- `src/App.vue` — корневой компонент и состояние корзины.
- `src/components/` — ProductCard, ProductList, ShoppingCart.
- `src/data/products.js` — три товара.
- `src/assets/images/` и `src/assets/icons/` — изображения и иконки.
- `src/style.css` — базовые стили страницы и видимый фокус.

## Проверка

Запуск через `npm run dev` и production-сборка `npm run build` проверены. В браузере проверены добавление и повторное добавление, сумма корзины, удаление, очистка, раскрытие, поиск, пустые состояния, ограничения количества и ширина 390 px. Ошибок приложения и предупреждений Vue не обнаружено.

1. Открыть страницу: видны три товара и сообщение о пустой корзине.
2. У первого товара выбрать количество 2 и нажать Add to Cart: счетчик 2, сумма $36.00.
3. Повторно добавить товар: одна строка с количеством 4 и суммой $72.00.
4. Добавить Social Media Kit: две строки, счетчик 5, общая сумма $88.00.
5. Проверить удаление строки, очистку корзины и переключение Hide cart / Show cart.
6. Ввести `social` в поиск: остается один товар; ввести отсутствующее название: сообщение No products found.
7. Проверить мобильный вид 390 px и отсутствие горизонтальной прокрутки.
8. Выполнить `npm run build`.

Состояние хранится в памяти и сбрасывается при перезагрузке. Серверная часть, оплата и внешние библиотеки управления состоянием не используются.

## Документация

- [Options API](https://vuejs.org/guide/introduction.html#api-styles)
- [Компоненты](https://vuejs.org/guide/essentials/component-basics.html)
- [Руководство по стилю](https://vuejs.org/style-guide/)
