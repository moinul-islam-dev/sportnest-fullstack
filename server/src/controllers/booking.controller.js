import { ObjectId } from 'mongodb';
import { facilitiesCollection, facilitiesBookingCollection } from '../config/db.js';
import { createBookingSchema, bookingDateQuerySchema } from '../validators/booking.validator.js';

export const createBooking = async (req, res) => {
    try {
        // ১. Zod দিয়ে মাত্র ৪ লাইনে বুকিং ডাটা ও facility ID চেক
        const validation = createBookingSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).send({
                success: false,
                message: validation.error.issues[0].message,
            });
        }

        const facilityBookingData = validation.data;

        // ২. ডাটাবেসে ফ্যাসিলিটি আছে কি না চেক
        const existingFacility = await facilitiesCollection.findOne({
            _id: new ObjectId(facilityBookingData.facility)
        });

        if (!existingFacility) {
            return res.status(404).send({
                success: false,
                message: "This facility is no longer available"
            });
        }

        // ৩. বুকিং সেভ করা
        const result = await facilitiesBookingCollection.insertOne(facilityBookingData);

        return res.status(201).send({
            success: true,
            message: "Booking created successfully",
            insertedId: result.insertedId
        });
    } catch (error) {
        console.error("Failed to create booking:", error);
        return res.status(500).send({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const getUserBookings = async (req, res) => {
    try {
        const userID = req.user.sub;

        if (!userID) {
            return res.status(400).send({
                success: false,
                message: "User ID is required"
            });
        }

        const result = await facilitiesBookingCollection.find({ userID }).toArray();

        return res.status(200).send({
            success: true,
            message: "Successfully retrieved user bookings",
            data: result
        });
    } catch (err) {
        console.error("Failed to fetch bookings", err);
        return res.status(500).send({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const getFacilityBookingsByDate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).send({
                success: false,
                message: "Invalid facility ID"
            });
        }

        // ১. Zod দিয়ে bookingDate চেক
        const queryValidation = bookingDateQuerySchema.safeParse(req.query);
        if (!queryValidation.success) {
            return res.status(400).send({
                success: false,
                message: queryValidation.error.issues[0].message,
            });
        }

        const { bookingDate } = queryValidation.data;

        // ২. ফ্যাসিলিটি চেক
        const facility = await facilitiesCollection.findOne({
            _id: new ObjectId(id)
        });

        if (!facility) {
            return res.status(404).send({
                success: false,
                message: "Facility not found"
            });
        }

        // ৩. বুকিং খুঁজে বের করা
        const result = await facilitiesBookingCollection
            .find(
                { facility: id, bookingDate },
                { projection: { _id: 1, startTime: 1, endTime: 1 } }
            )
            .toArray();

        return res.status(200).send({
            success: true,
            message: "Successfully retrieved existing bookings",
            data: result
        });
    } catch (error) {
        console.error("Failed to fetch existing bookings:", error);
        return res.status(500).send({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).send({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await facilitiesBookingCollection.findOne({
            _id: new ObjectId(id)
        });

        if (!booking) {
            return res.status(404).send({
                success: false,
                message: "Booking not found"
            });
        }

        await facilitiesBookingCollection.deleteOne({
            _id: new ObjectId(id)
        });

        return res.status(200).send({
            success: true,
            message: "Booking cancelled successfully"
        });
    } catch (error) {
        console.error("Error cancelling booking:", error);
        return res.status(500).send({
            success: false,
            message: "Internal Server Error"
        });
    }
};
