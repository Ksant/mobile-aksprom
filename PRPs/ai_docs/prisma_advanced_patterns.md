# Паттерн: Динамические атрибуты для товаров (Адаптировано для Language Learning Studio)

Для реализации гибкой структуры контента урока (слова, фразы, правила, теория) используй следующую схему в `prisma/schema.prisma`. Это позволит добавлять новые типы контента без изменения основной схемы.

```prisma
model LessonContent {
  id        String   @id @default(cuid())
  lesson    Lesson   @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  lessonId  String
  order     Int      // Порядок в уроке
  type      String   // "WORD", "PHRASE", "RULE", "THEORY", "INTRODUCTION", "PODCAST_SEGMENT"
  text      String   @db.Text
  
  prompt    Prompt? // Связь с промптом для картинки
  audio     Audio?  // Связь с аудио
  image     Image?  // Связь с картинкой

  @@index([lessonId])
}

// Пример использования:
// Создание записи для слова:
// prisma.lessonContent.create({
//   data: {
//     lessonId: "some-lesson-id",
//     order: 1,
//     type: "WORD",
//     text: "Hello"
//   }
// })

// Создание записи для правила:
// prisma.lessonContent.create({
//   data: {
//     lessonId: "some-lesson-id",
//     order: 2,
//     type: "RULE",
//     text: "Present Simple is used for habits."
//   }
// })
```

Этот подход позволяет гибко структурировать урок, комбинируя различные типы контента, и связывать их с генерируемыми артефактами (аудио, картинки, промпты).