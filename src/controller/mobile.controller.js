const Mobile=require('../model/mobile.model');

const createMobile = async (req, res) => {
    try {
        const mobile = new Mobile(req.body);
        await mobile.save();
        res.status(201).json({
            success: true,
            message: 'Mobile created successfully',
            data: mobile  ,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating mobile',
            data: error,
        });
    }
};

const getAllMobiles = async (req, res) => {
    try {
        const mobiles = await Mobile.find();
        res.status(200).json({
            success: true,
            message: 'Mobiles retrieved successfully',
            data: mobiles,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error retrieving mobiles',
            data: error,
        });
    }
};
const updateMobile = async (req, res) => {
    try {
        const mobile = await Mobile.findByIdAndUpdate(req.params.id ,req.body, {new: true});
        if (!mobile) {
            return res.status(404).json({
                success: false,
                message: 'Mobile not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Mobile updated successfully',
            data: mobile,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating mobile',
            data: error,
        });
    }
};
const deleteMobile = async (req, res) => {
    try {
        const mobile = await Mobile.findByIdAndDelete(req.params.id);
        if (!mobile) {
            return res.status(404).json({
                success: false,
                message: 'Mobile not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Mobile deleted successfully',
            data: mobile,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error deleting mobile',
            data: error,
        });
    }
};
module.exports = {
    createMobile,
    getAllMobiles,
    updateMobile,
    deleteMobile
};
