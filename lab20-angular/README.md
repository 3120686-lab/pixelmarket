# PixelMarket — лабораторная работа № 20

Вариант 3: интернет-магазин цифровых товаров на Angular. Выполнил: Валюкевич В. О., группа 310102.

## Запуск

Нужны Node.js 24.x и npm (проверено с Node.js 24.22.3). Angular CLI установлен локально, глобальная установка не нужна.

```bash
npm ci
npm start
```

Откройте http://localhost:4200. Остановить сервер: Ctrl+C.

```bash
npm run build
```

Готовая сборка: `dist/pixelmarket-angular/browser`. Это статические файлы; для просмотра нужен HTTP-сервер, например `npx http-server dist/pixelmarket-angular/browser`.

## Архитектура

Проект использует Angular 20.3 и модульный подход согласно заданию. Все компоненты имеют `standalone: false` и объявлены в `AppModule`. `BrowserModule` предоставляет директивы `*ngFor`, `*ngIf` и pipe `currency` через CommonModule.

| Сущность | Назначение |
| --- | --- |
| AppModule | Регистрация компонентов, BrowserModule, запуск AppComponent |
| AppComponent | Компоновка страницы, счетчик корзины |
| HeaderComponent | Название, навигация, счетчик через @Input |
| ProductListComponent | Внедрение ProductsService через конструктор, получение данных в ngOnInit, *ngFor |
| ProductCardComponent | Принимает один Product через @Input item, выводит изображение, название, цену, рейтинг |
| ProductsService | @Injectable({ providedIn: 'root' }), getData() возвращает три mock-товара |
| Product | Интерфейс с id, name, price, imageUrl, rating и дополнительным category |

Стили компонентов размещены в `*.component.css`; используется стандартная инкапсуляция Angular Emulated. Глобальный файл задает только фон, шрифт и общие правила. Шрифт: Inter при наличии в системе, иначе Arial; внешние сетевые шрифты не требуются.

Данные: `ProductsService → ProductListComponent → [item] → ProductCardComponent`. Событие добавления идет через `@Output()` в список и AppComponent; счетчик передается в HeaderComponent. Корзина учебная: без оплаты, серверной части и сохранения после перезагрузки. Количество ограничено 1–99; после добавления кнопки карточки блокируются.

## Структура

- `src/app/app.module.ts` — корневой модуль.
- `src/app/app.component.*` — корневой компонент.
- `src/app/components/header/` — шапка.
- `src/app/components/product-list/` — список.
- `src/app/components/product-card/` — карточка.
- `src/app/services/products.service.ts` — данные.
- `src/app/models/product.ts` — модель.
- `src/assets/images/` — JPEG-изображения.
- `src/assets/icons/` — SVG-иконки.
- `docs/` — отчет PDF, редактируемый DOCX и скриншоты.

## Создание через Angular CLI

Фактически использованные команды до заполнения шаблонов и стилей:

```bash
npx @angular/cli@20.3.43 new pixelmarket-angular --no-standalone --routing=false --style=css --skip-git --skip-tests --defaults --package-manager=npm
cd pixelmarket-angular
npx ng generate component components/header --standalone=false --type=component --skip-tests
npx ng generate component components/product-card --standalone=false --type=component --skip-tests
npx ng generate component components/product-list --standalone=false --type=component --skip-tests
npx ng generate service services/products --type=service --skip-tests
```

Корневые файлы переименованы в `app.component.*` и `app.module.ts`. Флаг `--type=component` сохраняет имена файлов `*.component.*`. `--no-standalone` нужен для требуемого в задании @NgModule.

## Оформление и ассеты

Вид восстановлен по приложенному отчету ЛР №19: PixelMarket, фон #F5F7FA, основной цвет #6C5CE7, три карточки товаров. Исходные файлы ЛР №17 отдельно не предоставлялись. JPEG-файлы вырезаны из скриншота предыдущего отчета, SVG-иконки корзины и звезды воссозданы. Если доступны оригиналы ЛР №17, замените одноименные файлы в `src/assets`, сохранив пути. Точное совпадение с исходным макетом Figma не проверялось.

## Проверка

Production-сборка `npm run build` и браузерная проверка пройдены. Проверены три карточки, загрузка всех изображений, выбор двух единиц товара, блокировка кнопок после добавления, счетчик 2 и отсутствие горизонтальной прокрутки на ширине 390 px. Ошибок приложения в браузере не обнаружено. Результаты: `docs/verification.json`; реальные скриншоты: `docs/screenshots/`.

Сценарий для повторной ручной проверки:

1. На странице три товара с изображением, названием, ценой и рейтингом.
2. У первого товара «−» неактивна при количестве 1; нажать «+», получить 2.
3. Нажать Add to Cart: кнопка становится In Cart ✓, счетчик корзины равен 2, количество блокируется.
4. На ширине 390 px карточки располагаются в один столбец, горизонтальной прокрутки нет.
5. После перезагрузки учебная корзина сбрасывается.

## Репозиторий

Работа размещена в папке `lab20-angular` репозитория:
https://github.com/3120686-lab/pixelmarket/tree/main/lab20-angular

Получение и запуск после загрузки:

```bash
git clone https://github.com/3120686-lab/pixelmarket.git
cd pixelmarket/lab20-angular
npm ci
npm start
```

Корень репозитория содержит предыдущую работу на React; команды Angular следует выполнять внутри `lab20-angular`.

Для публикации последующих изменений из папки Angular-проекта:

```bash
git add .
git commit -m "Обновлена ЛР20"
git push
```

Для сдачи используйте ссылку на папку `lab20-angular` и файл `docs/Report_LR20_Valyukevich.pdf`.

## Документация

- [Модули Angular](https://angular.dev/guide/ngmodules/overview)
- [Dependency Injection](https://angular.dev/guide/di)
- [Angular CLI](https://angular.dev/tools/cli)
