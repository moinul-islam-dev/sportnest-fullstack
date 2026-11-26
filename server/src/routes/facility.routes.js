import express from 'express';
import {
    getAllFacilities,
    createFacility,
    getMyFacilities,
    getFacilityById,
    updateFacility,
    deleteFacility
} from '../controllers/facility.controller.js';

const router = express.Router();

router.get('/', getAllFacilities);
router.post('/', createFacility);
router.get('/my-facilities', getMyFacilities);
router.get('/:id', getFacilityById);
router.patch('/:id', updateFacility);
router.delete('/:id', deleteFacility);

export default router;
