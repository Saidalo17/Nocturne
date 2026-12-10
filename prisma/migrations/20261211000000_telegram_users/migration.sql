CREATE TABLE "TelegramUser" (
    "chatId" TEXT NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'ru',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TelegramUser_pkey" PRIMARY KEY ("chatId")
);
