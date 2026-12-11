CREATE TYPE "BookingStatus" AS ENUM ('NEW', 'CONFIRMED', 'CANCELLED');

CREATE TABLE "Booking" (
    "id" SERIAL NOT NULL,
    "feedbackId" INTEGER NOT NULL,
    "tableId" INTEGER NOT NULL,
    "date" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "status" "BookingStatus" NOT NULL DEFAULT 'NEW',

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BookingSlot" (
    "tableId" INTEGER NOT NULL,
    "date" TEXT NOT NULL,
    "hour" INTEGER NOT NULL,
    "bookingId" INTEGER NOT NULL,

    CONSTRAINT "BookingSlot_pkey" PRIMARY KEY ("date","hour","tableId")
);

CREATE UNIQUE INDEX "Booking_feedbackId_key" ON "Booking"("feedbackId");

CREATE INDEX "BookingSlot_bookingId_idx" ON "BookingSlot"("bookingId");

ALTER TABLE "Booking" ADD CONSTRAINT "Booking_feedbackId_fkey" FOREIGN KEY ("feedbackId") REFERENCES "Feedback"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "BookingSlot" ADD CONSTRAINT "BookingSlot_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE CASCADE ON UPDATE CASCADE;
