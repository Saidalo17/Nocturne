# Прогресс (читать после сжатия контекста)

## Сделано

- Этап 1: скиллы в `.claude/skills` (у `unslop` только тексты, без скриптов), документы в `PRD/`.
- Этап 2: визуальная часть. `npm run check` проходит, проверено в браузере на десктопе и мобильном.

## Дальше

Этап 3 из `PRD/SPEC/TASKS.md`: Neon + Prisma.

## Что нужно от владельца

- `gh auth login` (аккаунт `Saidalo17`), без этого не пушить.
- `npx neonctl@latest auth`.
- Позже: `GEMINI_API_KEY`, `GROQ_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.

## Временные заглушки

- Контент: `src/data/demo.ts` (выдуманные адрес, телефон, меню, афиша).
- Ответ ассистента: `placeholder` в `src/components/Assistant.tsx`.
- Форма в `src/components/Booking.tsx` ничего не отправляет.

## «Атмосферная» версия главной (10.12.2026)

Готово: заставка с «Enter the Experience», видео на первом экране, прожектор,
дым, линии ар-деко, золотой курсор, «Tonight at Nocturne», «Наш джаз», афиша с
фото, авторские коктейли, галерея, Jazz Radio (генерируется в `src/lib/radio.ts`),
плейлист, частные вечера, схема зала с бронью, карта, секретное меню `/secret`.
Карусель фото переехала на `/menu`.

Дальше по `SPEC/TASKS.md`: этап 3 (Neon + Prisma). Туда же перенести новые
данные из `src/data/demo.ts`; бронь подключить на этапе 6 (сейчас форма никуда
не отправляется и просит позвонить).

## Этап 3: база данных

Готов код: `prisma/` (схема, миграция, сид), `src/lib/db.ts`, `src/lib/content.ts`.
Проверено на `npx prisma dev`. Осталось: проект в Neon (нужен вход
`neonctl auth`), затем `.env` с `DATABASE_URL` и `DIRECT_URL`,
`npm run db:migrate`, `npm run db:seed`.

## Этап 4: админка

Готово: `/admin/login` (пароль `ADMIN_PASSWORD`), `/admin/content`,
`/admin/knowledge-base` с проверкой поиска. Поиск: `src/lib/kb/`.
Проверено на локальной базе `npx prisma dev`.

Дальше этап 5: `/api/chat` поверх `src/lib/kb/search.ts`, small talk в сиде,
Gemini и Groq (нужны ключи), сообщения гостей и аналитика в админке.

## Этап 5: ассистент

Готово: `/api/chat`, `src/lib/assistant/`, small talk (`src/data/small-talk.ts`,
попадает в базу при сиде), `/admin/messages`, `/admin/analytics`. Gemini и Groq
проверены только на заглушке: настоящих ключей ещё нет.

Дальше этап 6: обратная связь в БД и Telegram, мини-приложение `/tg`.

## Подключения (10.12.2026)

Neon: проект `nocturne` (`still-tooth-43337631`, Франкфурт), миграция и сид
применены. GitHub: `main` отправляется в `Saidalo17/Nocturne`.

## Этап 6: заявки и Telegram

Готово в коде: `/api/requests`, `/admin/feedback`, `/tg`, `npm run tg:menu`.
Доставка в @NocturneJazzBar_bot проверена. Осталось: деплой на публичный
HTTPS-адрес и `npm run tg:menu -- <адрес>` для кнопки меню бота.

## Деплой (10.12.2026)

Vercel: проект `myhood/nocturne`, https://nocturne-beta-six.vercel.app, регион
fra1. Переменные окружения заданы в production. Выкладка:
`npx vercel deploy --prod`. Кнопка меню бота ведёт на `/tg`.

Дальше этап 7: unit-тесты и E2E.

## Этап 7: тесты (10.12.2026)

32 unit-теста (`npm test`) и 9 E2E (`npm run test:e2e`) проходят.

## Этап 8: языки и бот

Переводы в `src/i18n/` (ключ — русский текст; нового текста из админки без
перевода гость видит по-русски). Язык выбирает `src/proxy.ts` по cookie или
`?lang=`. Бот: `src/lib/bot/`, webhook `/api/telegram`, подключение
`npm run tg:setup -- <адрес>`.
