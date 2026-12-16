# MKT-06A. Аудит публикации

Дата сверки: 10.12.2026. Рабочая ветка `codex/site-concept-home`, SHA `a2db807fb3ccbbd13c9ad58cc47507f5e35cf530`. PR № 38 остаётся Draft. Настройки публикации не менялись. GitHub Pages не отключался. Защита Vercel не снималась.

## Постоянный адрес предварительного просмотра

https://real-estate-decision-service-git-codex-si-579e4e-eubocharowa-wq.vercel.app

Этот адрес — устойчивый alias ветки `codex/site-concept-home`. После каждого успешного Vercel Preview ветки он сам начинает открывать последний успешный деплой. Уникальный адрес коммита остаётся привязанным к SHA.

Для `a2db807` GitHub фиксирует Preview success:

https://real-estate-decision-service-r09elyhtq-eubocharowa-wq.vercel.app

И постоянный адрес, и уникальный адрес без входа Vercel отвечают `302` на SSO и отдают `noindex`. Защита предварительной версии работает. Поэтому пиксели страниц сняты не с хоста Vercel, а с локальной production-сборки того же SHA. Заголовки этой сборки:

- Главная: «Помогаю выбрать недвижимость и грамотно организовать сделку».
- Услуги: «Недвижимость. Ипотека. Сделки.»
- Новостройки: «Новостройки. Выбор начинается не с квартиры.»
- Вторичное жильё: «Вторичное жильё. Важно знать, что именно вы покупаете.»

На 390 и 1440 px горизонтальной прокрутки нет. Изображения портрета, услуг, новостроек и интерьера вторичного жилья загружаются. Переходы между этими четырьмя страницами открывают нужные заголовки.

Кадры: `screenshots/current-home-1440.png`, `current-home-390.png`, `current-services-1440.png`, `current-services-390.png`, `current-new-buildings-1440.png`, `current-new-buildings-390.png`, `current-secondary-1440.png`, `current-secondary-390.png`.

## GitHub Pages

Источник: ветка `main`, тип сборки `workflow`.

Workflow: `.github/workflows/pages-preview.yml`, «GitHub Pages static preview». Запуск — push в `main` или ручной. Последний успешный деплой: SHA `2a7e9cef07e50633e83e7dd4451c930d619f0a0a`, merge PR № 37, 6 декабря 2026. Это текущий `main`, не рабочая ветка.

Публичный адрес https://eubocharowa-wq.github.io/real-estate-decision-service/ показывает старую главную «Помогаем выбрать недвижимость, а не листать объявления». «Услуги», «Новостройки» и «Вторичное жильё» отвечают 404. Кадры этого снимка: `screenshots/pages-home-1440.png`, `pages-services-1440.png`, `pages-new-buildings-1440.png`, `pages-secondary-1440.png`.

Текущий production https://real-estate-decision-service.vercel.app открыт без SSO и тоже отдаёт старый `main`. Отдельный домен не подключён. Новая production-версия не согласована.

## Где Pages используется в проекте

Публикация не является единственной копией кода. Её отключение не удаляет репозиторий.

- Workflow `.github/workflows/pages-preview.yml` и скрипты `scripts/prepare-github-pages-preview.mjs`, `scripts/check-pages-preview-links.mjs`.
- Префикс картинок и закрытая отправка формы при `GITHUB_PAGES_STATIC_PREVIEW=1`: `src/site-content/brand-assets.ts`, `src/site-content/entry-scenarios.ts`, `app/request-entry.tsx`, `app/(public)/selection/page.tsx`.
- Тесты: `tests/public-site.test.tsx`, `tests/privacy/intake-page-access.test.tsx`, `tests/staging/dynamic-runtime.test.ts`.
- Документы и задачи: `README.md`, `docs/09-pilot/dynamic-staging.md`, `docs/09-pilot/README.md`, `docs/09-pilot/public-data-write-guard.md`, `tasks/TASK-022.md`, `tasks/TASK-025.md`, `tasks/TASK-025B.md`, `tasks/TASK-P0-029.md`, дорожная карта.

## Рекомендация на момент TASK-MKT-06A

Не переключать Pages на рабочую ветку: экспорт публичный, вырезает серверные маршруты и обходит SSO. Эта рекомендация действовала до отдельного задания TASK-MKT-06B.

## Решение TASK-MKT-06B

Задание разрешило обновить публичный статический адрес из рабочей ветки, не меняя серверную сборку Vercel. Workflow по-прежнему готовит экспорт только внутри runner: удаляет серверные маршруты, ставит `output: "export"`, `basePath` и запрет индексации. В репозитории `next.config.ts` остаётся динамическим.

Push в `codex/site-concept-home` заново собирает и публикует этот экспорт. Push в `main` его больше не запускает, чтобы снимок от 6 декабря не заменил актуальные страницы. Когда коммерческие страницы будут в `main`, триггер нужно вернуть на `main`. Ручной запуск сохранён. Более поздний push отменяет незавершённую предыдущую сборку.

Среда `github-pages` пускает деплой только с явно разрешённых веток. К политике `main` добавлена `codex/site-concept-home`.

`main` опережает рабочую ветку одним коммитом `2a7e9cef07e50633e83e7dd4451c930d619f0a0a` (merge PR № 37). Он добавляет раннюю страницу `/property-check` и правки тестов. На рабочей ветке эта страница уже есть в более поздней редакции. Принудительного слияния нет.

Проверенный локальный экспорт содержит «Главную», «Услуги», «Новостройки» и «Вторичное жильё», логотип и фотографии. Ссылок на `/selection` нет. Серверных маршрутов `/api`, `/expert`, `/add-url`, `/comparison`, `/request`, `/shortlist` в экспорте нет. Страница `/selection` остаётся в экспорте как статический экран без формы и без входящих ссылок; отправка на ней закрыта флагом preview.

## Порядок после каждого этапа

1. Изменения остаются в `codex/site-concept-home`. PR № 38 остаётся Draft.
2. Push. Дождаться Preview success именно для нового SHA и успешного workflow «GitHub Pages static preview».
3. Смотреть защищённую версию по постоянному адресу ветки Vercel. Публичную статику смотреть на https://eubocharowa-wq.github.io/real-estate-decision-service/ .
4. `main` и production `https://real-estate-decision-service.vercel.app` не обновлять этим заданием.
5. Индексацию, формы, API и защиту Preview не менять.
