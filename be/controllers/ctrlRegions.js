const regionsService = require("../services/regionsService");

exports.getRegions = async (req, res, next) => {
    try {
        const regions = await regionsService.getAllRegions();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách vùng miền thành công",
            data: regions
        });
    } catch (error) {
        next(error);
    }
};

exports.getRegion = async (req, res, next) => {
    try {
        const region = await regionsService.getRegionById(req.params.id);
        if (!region) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy vùng miền có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Lấy thông tin vùng miền thành công",
            data: region
        });
    } catch (error) {
        next(error);
    }
};

exports.createRegion = async (req, res, next) => {
    try {
        const newRegion = await regionsService.createRegion(req.body);
        res.status(201).json({
            success: true,
            message: "Tạo vùng miền thành công",
            data: newRegion
        });
    } catch (error) {
        next(error);
    }
};

exports.updateRegion = async (req, res, next) => {
    try {
        const updatedRegion = await regionsService.updateRegion(req.params.id, req.body);
        if (!updatedRegion) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy vùng miền có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật vùng miền thành công",
            data: updatedRegion
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteRegion = async (req, res, next) => {
    try {
        const success = await regionsService.deleteRegion(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy vùng miền có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa vùng miền thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
