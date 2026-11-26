import express from 'express';
import cors from 'cors';
import bookingRoutes from './routes/booking.routes.js';
import facilityRoutes from './routes/facility.routes.js';

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// API Routes (bookingRoutes আগে মাউন্ট করা হয়েছে যাতে /booking পাথটি /:id এর সাথে কনফ্লিক্ট না করে)
app.use('/facilities', bookingRoutes);
app.use('/facilities', facilityRoutes);

export default app;
