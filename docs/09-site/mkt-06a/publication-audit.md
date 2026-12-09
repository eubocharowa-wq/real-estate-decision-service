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

## Рекомендация

Не переключать Pages на рабочую ветку: экспорт публичный, вырезает серверные маршруты и обходит SSO.

После отдельного согласования снять публикацию GitHub Pages в настройках репозитория, не удаляя workflow, скрипты и тесты. Тогда старый адрес перестанет показывать устаревший сайт, а исходный код и возможность статического экспорта останутся. До согласования Pages не отключать и не обновлять с черновых коммитов.

## Порядок после каждого этапа

1. Изменения остаются в `codex/site-concept-home`. PR № 38 остаётся Draft.
2. Push. Дождаться Preview success именно для нового SHA.
3. Смотреть сайт по постоянному адресу ветки под входом Vercel. Уникальный адрес деплоя хранит этот SHA.
4. `main`, production `https://real-estate-decision-service.vercel.app` и GitHub Pages не обновлять.
5. Индексацию, формы, API и защиту Preview не менять.
