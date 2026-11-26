import express from 'express';
import verifyToken from '../middlewares/verifyToken.js';
import {
    createBooking,
    getUserBookings,
    getFacilityBookingsByDate,
    cancelBooking
} from '../controllers/booking.controller.js';

const router = express.Router();

router.post('/booking', createBooking);
router.get('/booking', verifyToken, getUserBookings);
router.delete('/booking/:id', cancelBooking);
router.get('/:id/bookings', getFacilityBookingsByDate);

export default router;
