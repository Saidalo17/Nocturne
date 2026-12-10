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
