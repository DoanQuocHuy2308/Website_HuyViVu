const tourTypeService = require("../services/tourTypeService");

exports.getTourTypes = async (req, res, next) => {
    try {
        const types = await tourTypeService.getAllTourTypes();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách loại tour thành công",
            data: types
        });
    } catch (error) {
        next(error);
    }
};

exports.getTourType = async (req, res, next) => {
    try {
        const type = await tourTypeService.getTourTypeById(req.params.id);
        if (!type) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy loại tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Lấy thông tin loại tour thành công",
            data: type
        });
    } catch (error) {
        next(error);
    }
};

exports.createTourType = async (req, res, next) => {
    try {
        const newType = await tourTypeService.createTourType(req.body);
        res.status(201).json({
            success: true,
            message: "Tạo loại tour thành công",
            data: newType
        });
    } catch (error) {
        next(error);
    }
};

exports.updateTourType = async (req, res, next) => {
    try {
        const updatedType = await tourTypeService.updateTourType(req.params.id, req.body);
        if (!updatedType) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy loại tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật loại tour thành công",
            data: updatedType
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteTourType = async (req, res, next) => {
    try {
        const success = await tourTypeService.deleteTourType(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy loại tour có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa loại tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
