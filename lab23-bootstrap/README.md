# PixelMarket — лабораторная работа № 23

Вариант 3. Валюкевич В. О., группа 310102.

React-приложение PixelMarket с Redux-корзиной оформлено с React Bootstrap. Используется одна UI-библиотека; MUI и другие UI-фреймворки не подключены.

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
cd pixelmarket/lab23-bootstrap
npm ci
npm run dev
```

Команды выполняются внутри `lab23-bootstrap`, где расположен `package.json`.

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

## Выбор и интеграция UI-библиотеки

Выбран React Bootstrap: готовые React-компоненты, сетка из 12 колонок, адаптивные брейкпоинты и утилитарные классы позволяют заменить кастомные элементы без изменения Redux-логики.

```bash
npm install react-bootstrap bootstrap
```

В `src/main.jsx` перед локальными стилями подключен `bootstrap/dist/css/bootstrap.min.css`. Bootstrap JavaScript bundle не используется: поведением компонентов управляет React Bootstrap.

| Прежний элемент | React Bootstrap |
| --- | --- |
| ProductCard | Card, Card.Img, Card.Body, Card.Title, Card.Text |
| Кастомный Button | Button |
| QuantitySelector | InputGroup, Form.Control, Button |
| Шапка | Navbar, Nav, Navbar.Toggle, Navbar.Collapse |
| CartIcon | Button, Badge |
| ShoppingCart | Card, ListGroup, Button |
| CSS-сетка каталога | Container, Row, Col |

## Адаптивность

```jsx
<Container>
  <Row className="g-4">
    {products.map((product) => (
      <Col key={product.id} xs={12} md={6} lg={4}>
        <ProductCard {...product} />
      </Col>
    ))}
  </Row>
</Container>
```

| Ширина | Колонок | Настройка |
| --- | --- | --- |
| Менее 768 px | 1 | xs={12} |
| 768–991 px | 2 | md={6} |
| От 992 px | 3 | lg={4} |

На мобильном экране навигация раскрывается через Navbar.Toggle. Используются `g-4`, `gap-*`, `d-flex`, `flex-wrap`, `mt-*`, `p-*`, `h-100`, `border-0`, `shadow-sm`, `text-body-secondary`, `rounded`.

В собственном CSS оставлены фон, шрифт, фиолетовая тема кнопок, пропорции изображений и ширина InputGroup. Кастомные стили кнопок, карточек и сетки удалены. Компонент StarRating сохранен для SVG-рейтинга; данные товаров по-прежнему передаются через props.

## Сохранение функциональности

Redux store, действия и селекторы соответствуют версии ЛР №22. Добавление, глобальный счетчик, удаление, очистка, блокировка и повторная доступность карточек сохранены. Визуальные компоненты не управляют собственной копией корзины.

## Документация

- [Установка React Bootstrap](https://react-bootstrap.github.io/docs/getting-started/introduction/)
- [Система сеток](https://react-bootstrap.github.io/docs/layout/grid/)
- [InputGroup](https://react-bootstrap.github.io/docs/forms/input-group/)
