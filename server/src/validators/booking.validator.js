import { z } from "zod";
import { ObjectId } from "mongodb";

// ১. বুকিং তৈরি করার ভ্যালিডেশন
export const createBookingSchema = z.object({
    facility: z.string().refine((val) => ObjectId.isValid(val), {
        message: "Invalid facility ID",
    }),
    bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid booking date (YYYY-MM-DD)").optional(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    userID: z.string().optional(),
}).passthrough(); // .passthrough() দিলে ফ্রন্টএন্ড থেকে আসা বাকি ফিল্ডগুলোও (যেমন: payableAmount, userName) আটকাবে না

// ২. কুয়েরি প্যারামিটারের তারিখ চেক করার ভ্যালিডেশন
export const bookingDateQuerySchema = z.object({
    bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "A valid booking date is required"),
});
