# PixelMarket — лабораторная работа № 22

Вариант 3. Валюкевич В. О., группа 310102.

React-приложение из ЛР №19 дополнено централизованной корзиной на Redux Toolkit и React Redux.

## Запуск

Нужны Node.js 24.x и npm.

```bash
npm ci
npm run dev
```

Откройте адрес из вывода Vite (обычно http://localhost:5173). Остановка: Ctrl+C.

```bash
npm test
npm run lint
npm run build
npm run preview
```

`npm test` проверяет действия и селекторы корзины; `lint` проверяет JavaScript/React; `build` создает production-сборку в `dist`; `preview` запускает ее локальный просмотр. Версии зависимостей зафиксированы в `package-lock.json`.

## Получение проекта

```bash
git clone https://github.com/3120686-lab/pixelmarket.git
cd pixelmarket/lab22-redux
npm ci
npm run dev
```

Команды выполняются внутри `lab22-redux`, где расположен `package.json`.

## Глобальное состояние

`src/store/cartSlice.js` определяет срез `cart`, `src/store/index.js` создает хранилище с `configureStore`. В `src/main.jsx` корневой компонент обернут в `<Provider store={store}>`.

Форма состояния:

```js
{ cart: { items: [{ id, title, image, category, rating, price, quantity }] } }
```

| Действие | Payload | Результат |
| --- | --- | --- |
| addItem | Товар с quantity от 1 до 99 | Добавляет строку либо увеличивает количество существующей |
| removeItem | id | Удаляет товар |
| clearCart | Нет | Очищает массив |

Селекторы: `selectCartItems`, `selectTotalQuantity`, `selectTotalPrice`, `selectIsInCart`. Количество в шапке — сумма `quantity`, а не число уникальных строк.

`ProductCard` вызывает `useDispatch` и отправляет `addItem`. `CartIcon` независимо подписан на `selectTotalQuantity` через `useSelector`. `ShoppingCart` читает товары и итог, отправляет действия удаления/очистки. Счетчик и содержимое корзины не дублируются в локальном состоянии и не передаются через App/Header.

В ProductCard локально хранится только количество, выбранное перед добавлением. Признак In Cart вычисляется из store. После добавления карточка блокирует кнопку и селектор, как в ЛР №19. Удаление или очистка корзины реактивно разблокируют карточку. `QuantitySelector` — управляемый компонент с props `value`, `onChange`, `disabled`.

Состояние хранится в памяти и сбрасывается при перезагрузке; серверная часть и оплата не реализованы.

## Результаты проверки

Пройдены пять автоматических проверок Redux, production-сборка и проверка oxlint. В браузере проверены глобальный счетчик, сумма $52.00 для двух единиц первого товара и одной второго, удаление, очистка, разблокировка карточек, границы 1–99 и сброс после перезагрузки. На ширинах 1280, 768 и 390 px подтверждены 3, 2 и 1 колонка соответственно, без горизонтальной прокрутки. Ошибок приложения и предупреждений React не обнаружено.

## Проверка интерфейса

1. При открытии страницы отображаются три товара и пустая корзина.
2. У первого товара нажать «+» и Add to Cart: количество в шапке 2, сумма $36.00, кнопка In Cart неактивна.
3. Добавить Social Media Kit: счетчик 3, две строки, общая сумма $52.00.
4. Удалить Landing Page Template: счетчик 1, сумма $16.00, первая карточка снова доступна.
5. Clear cart очищает корзину и возвращает доступность всех карточек.
6. Проверить границы селектора 1 и 99 и отсутствие горизонтальной прокрутки на мобильном экране.

Изолированные проверки store дополнительно проверяют повторное действие для того же товара, неизменность предыдущего снимка состояния и отклонение некорректных данных.

## Изменения относительно ЛР №19

- В App удалены локальный cartCount и callback handleAddToCart.
- В Header удален prop cartCount; добавлен самостоятельный CartIcon.
- В ProductCard локальный isAdded заменен подпиской на store; callback onAddToCart удален.
- Добавлены cartSlice, configureStore, Provider, селекторы и ShoppingCart.
- Сохранены компоненты Button, Hero, StarRating, SVG-ассеты и CSS Modules.

## Установка state management

```bash
npm install @reduxjs/toolkit react-redux
```

## Структура

- `src/store/` — configureStore, cartSlice, селекторы и проверки.
- `src/components/ProductCard/` — карточка и отправка addItem.
- `src/components/CartIcon/` — глобальный счетчик.
- `src/components/ShoppingCart/` — содержимое и действия корзины.
- `src/components/QuantitySelector/` — выбор количества перед добавлением.
- `src/assets/` — SVG-изображения и иконки.

## Документация

- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Redux hooks](https://react-redux.js.org/api/hooks)
