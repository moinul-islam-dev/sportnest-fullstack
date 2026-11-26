import { z } from "zod";

// সময়ের ফরম্যাট (HH:MM) চেক করার রুল
const timeRangeSchema = z.object({
    startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid start time"),
    endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid end time"),
}).refine((data) => data.startTime < data.endTime, {
    message: "Start time must be before end time",
});

// মূল আপডেট স্কিমা
export const updateFacilitySchema = z.object({
    name: z.string().trim().min(1, "Name cannot be empty").optional(),
    sportType: z.string().trim().min(1).optional(),
    imageUrl: z.string().trim().min(1).optional(),
    location: z.string().trim().min(1).optional(),
    pricePerHour: z.number().nonnegative("Price cannot be negative").optional(),
    capacity: z.number().int().positive("Capacity must be greater than 0").optional(),
    availableTimeRanges: z.array(timeRangeSchema).optional(),
    description: z.string().trim().min(1).optional(),
})
.strict() // বাইরের কোনো অজানা ফিল্ড আসলে আটকে দেবে
.refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update", // ফাঁকা অবজেক্ট {} আটকে দেবে
});
