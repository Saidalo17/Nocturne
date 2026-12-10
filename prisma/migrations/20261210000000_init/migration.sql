-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Language" AS ENUM ('RU', 'UZ_LATN', 'UZ_CYRL', 'EN');

-- CreateEnum
CREATE TYPE "EntryStatus" AS ENUM ('DRAFT', 'PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "AnswerSource" AS ENUM ('ADMIN', 'AI');

-- CreateEnum
CREATE TYPE "MatchType" AS ENUM ('EXACT', 'VARIANT', 'KEYWORD', 'SEMANTIC', 'AI', 'NONE');

-- CreateEnum
CREATE TYPE "FeedbackKind" AS ENUM ('FEEDBACK', 'BOOKING');

-- CreateTable
CREATE TABLE "SiteContent" (
    "key" TEXT NOT NULL,
    "locale" "Language" NOT NULL DEFAULT 'RU',
    "value" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "MenuItem" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "priceSum" INTEGER NOT NULL,
    "section" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MenuItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "coverSum" INTEGER NOT NULL DEFAULT 0,
    "image" TEXT NOT NULL,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseCategory" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "KnowledgeBaseCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseEntry" (
    "id" SERIAL NOT NULL,
    "question" TEXT NOT NULL,
    "normalizedQuestion" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "language" "Language" NOT NULL DEFAULT 'RU',
    "status" "EntryStatus" NOT NULL DEFAULT 'DRAFT',
    "source" "AnswerSource" NOT NULL DEFAULT 'ADMIN',
    "categoryId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KnowledgeBaseEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseVariant" (
    "id" SERIAL NOT NULL,
    "entryId" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "normalizedText" TEXT NOT NULL,

    CONSTRAINT "KnowledgeBaseVariant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseKeyword" (
    "id" SERIAL NOT NULL,
    "entryId" INTEGER NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "KnowledgeBaseKeyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseTag" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "KnowledgeBaseTag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeBaseAnalytics" (
    "id" SERIAL NOT NULL,
    "message" TEXT NOT NULL,
    "language" "Language" NOT NULL,
    "matchType" "MatchType" NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "entryId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KnowledgeBaseAnalytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feedback" (
    "id" SERIAL NOT NULL,
    "kind" "FeedbackKind" NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "sentToTelegram" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_KnowledgeBaseEntryToKnowledgeBaseTag" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_KnowledgeBaseEntryToKnowledgeBaseTag_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "SiteContent_key_locale_key" ON "SiteContent"("key", "locale");

-- CreateIndex
CREATE INDEX "MenuItem_section_position_idx" ON "MenuItem"("section", "position");

-- CreateIndex
CREATE INDEX "Event_startsAt_idx" ON "Event"("startsAt");

-- CreateIndex
CREATE UNIQUE INDEX "KnowledgeBaseCategory_slug_key" ON "KnowledgeBaseCategory"("slug");

-- CreateIndex
CREATE INDEX "KnowledgeBaseEntry_status_language_idx" ON "KnowledgeBaseEntry"("status", "language");

-- CreateIndex
CREATE INDEX "KnowledgeBaseEntry_normalizedQuestion_idx" ON "KnowledgeBaseEntry"("normalizedQuestion");

-- CreateIndex
CREATE INDEX "KnowledgeBaseVariant_normalizedText_idx" ON "KnowledgeBaseVariant"("normalizedText");

-- CreateIndex
CREATE INDEX "KnowledgeBaseVariant_entryId_idx" ON "KnowledgeBaseVariant"("entryId");

-- CreateIndex
CREATE INDEX "KnowledgeBaseKeyword_value_idx" ON "KnowledgeBaseKeyword"("value");

-- CreateIndex
CREATE INDEX "KnowledgeBaseKeyword_entryId_idx" ON "KnowledgeBaseKeyword"("entryId");

-- CreateIndex
CREATE UNIQUE INDEX "KnowledgeBaseTag_name_key" ON "KnowledgeBaseTag"("name");

-- CreateIndex
CREATE INDEX "KnowledgeBaseAnalytics_createdAt_idx" ON "KnowledgeBaseAnalytics"("createdAt");

-- CreateIndex
CREATE INDEX "KnowledgeBaseAnalytics_matchType_idx" ON "KnowledgeBaseAnalytics"("matchType");

-- CreateIndex
CREATE INDEX "Feedback_createdAt_idx" ON "Feedback"("createdAt");

-- CreateIndex
CREATE INDEX "_KnowledgeBaseEntryToKnowledgeBaseTag_B_index" ON "_KnowledgeBaseEntryToKnowledgeBaseTag"("B");

-- AddForeignKey
ALTER TABLE "KnowledgeBaseEntry" ADD CONSTRAINT "KnowledgeBaseEntry_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "KnowledgeBaseCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeBaseVariant" ADD CONSTRAINT "KnowledgeBaseVariant_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "KnowledgeBaseEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeBaseKeyword" ADD CONSTRAINT "KnowledgeBaseKeyword_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "KnowledgeBaseEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeBaseAnalytics" ADD CONSTRAINT "KnowledgeBaseAnalytics_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "KnowledgeBaseEntry"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_KnowledgeBaseEntryToKnowledgeBaseTag" ADD CONSTRAINT "_KnowledgeBaseEntryToKnowledgeBaseTag_A_fkey" FOREIGN KEY ("A") REFERENCES "KnowledgeBaseEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_KnowledgeBaseEntryToKnowledgeBaseTag" ADD CONSTRAINT "_KnowledgeBaseEntryToKnowledgeBaseTag_B_fkey" FOREIGN KEY ("B") REFERENCES "KnowledgeBaseTag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

