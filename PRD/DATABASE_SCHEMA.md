# Nocturne: схема базы данных

| Модель                   | Поля                                                                                             | Индексы                                |
| ------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------- |
| `SiteContent`            | key, locale, value, updatedAt                                                                    | unique(key, locale)                    |
| `MenuItem`               | name, description, priceSum (Int), section, position, isVisible                                  | (section, position)                    |
| `Event`                  | title, description, startsAt, coverSum, isVisible                                                | startsAt                               |
| `KnowledgeBaseCategory`  | slug, name                                                                                       | unique slug                            |
| `KnowledgeBaseEntry`     | question, normalizedQuestion, answer, language, status, source, categoryId, createdAt, updatedAt | (status, language), normalizedQuestion |
| `KnowledgeBaseVariant`   | entryId, text, normalizedText                                                                    | normalizedText                         |
| `KnowledgeBaseKeyword`   | entryId, value                                                                                   | value                                  |
| `KnowledgeBaseTag`       | name, entries (m:n)                                                                              | unique name                            |
| `KnowledgeBaseAnalytics` | message, language, matchType, confidence, entryId?, createdAt                                    | createdAt, matchType                   |
| `Feedback`               | kind (FEEDBACK, BOOKING), name, phone, text, sentToTelegram, createdAt                           | createdAt                              |

Перечисления:

- `Language`: `RU`, `UZ_LATN`, `UZ_CYRL`, `EN`
- `EntryStatus`: `DRAFT`, `PENDING`, `PUBLISHED`
- `AnswerSource`: `ADMIN`, `AI`
- `MatchType`: `EXACT`, `VARIANT`, `KEYWORD`, `SEMANTIC`, `AI`, `NONE`

«Сообщения пользователей» в админке это строки `KnowledgeBaseAnalytics`; их можно редактировать и удалять.

Удаление записи базы знаний каскадно удаляет варианты и ключевые слова, а в аналитике обнуляет `entryId`.

Миграции: `npx prisma migrate dev` локально, `npx prisma migrate deploy` на сервере. Проект Neon создаётся через `neonctl`.
