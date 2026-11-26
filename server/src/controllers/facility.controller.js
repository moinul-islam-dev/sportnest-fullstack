import { ObjectId } from 'mongodb';
import { facilitiesCollection } from '../config/db.js';
import { updateFacilitySchema } from '../validators/facility.validator.js';

export const updateFacility = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).send({ success: false, message: "Invalid facility ID" });
        }

        // ১. মাত্র এই কয় লাইনে পুরো ভ্যালিডেশন শেষ!
        const validation = updateFacilitySchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).send({
                success: false,
                message: validation.error.issues[0].message, // যে ফিল্ডে ভুল, তার নির্দিষ্ট মেসেজ দেখাবে
            });
        }

        // ২. ডাটাবেস চেক ও আপডেট (আপনার চেনা কাজ)
        const facility = await facilitiesCollection.findOne({ _id: new ObjectId(id) });
        if (!facility) {
            return res.status(404).send({ success: false, message: "Facility not found" });
        }

        await facilitiesCollection.updateOne({ _id: new ObjectId(id) }, { $set: validation.data });
        const updatedFacility = await facilitiesCollection.findOne({ _id: new ObjectId(id) });

        return res.status(200).send({
            success: true,
            message: "Facility updated successfully",
            data: updatedFacility
        });
    } catch (error) {
        console.error("Error updating facility:", error);
        return res.status(500).send({ success: false, message: "Internal Server Error" });
    }
};
