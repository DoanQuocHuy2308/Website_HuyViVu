const tourService = require("../services/tourService");

exports.getTours = async (req, res, next) => {
    try {
        const tours = await tourService.getAllTours();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách tour thành công",
            data: tours
        });
    } catch (error) {
        next(error);
    }
};

exports.getTour = async (req, res, next) => {
    try {
        const tour = await tourService.getTourById(req.params.id);
        if (!tour) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Lấy thông tin tour thành công",
            data: tour
        });
    } catch (error) {
        next(error);
    }
};

exports.createTour = async (req, res, next) => {
    try {
        const imagePaths = req.files ? req.files.map(file => "/images/" + file.filename) : [];
        const newTour = await tourService.createTour(req.body, imagePaths);
        res.status(201).json({
            success: true,
            message: "Tạo tour thành công",
            data: newTour
        });
    } catch (error) {
        next(error);
    }
};

exports.updateTour = async (req, res, next) => {
    try {
        const imagePaths = req.files && req.files.length > 0 
            ? req.files.map(file => "/images/" + file.filename) 
            : null; 

        const updatedTour = await tourService.updateTour(req.params.id, req.body, imagePaths);
        if (!updatedTour) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật tour thành công",
            data: updatedTour
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteTour = async (req, res, next) => {
    try {
        const success = await tourService.deleteTour(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
