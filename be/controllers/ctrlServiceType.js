const serviceTypeService = require("../services/serviceTypeService");

/**
 * Get all service types
 */
exports.getAllServiceTypes = async (req, res, next) => {
    try {
        const types = await serviceTypeService.getAllServiceTypes();

        res.status(200).json({
            success: true,
            message: "Lấy danh sách loại dịch vụ thành công",
            data: types
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get service type by ID
 */
exports.getServiceTypeById = async (req, res, next) => {
    try {
        const type = await serviceTypeService.getServiceTypeById(req.params.id);

        if (!type) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy loại dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            data: type
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create new service type
 */
exports.createServiceType = async (req, res, next) => {
    try {
        const type = await serviceTypeService.createServiceType(req.body);

        res.status(201).json({
            success: true,
            message: "Tạo loại dịch vụ thành công",
            data: type
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update service type
 */
exports.updateServiceType = async (req, res, next) => {
    try {
        const type = await serviceTypeService.updateServiceType(req.params.id, req.body);

        if (!type) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy loại dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật loại dịch vụ thành công",
            data: type
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete service type
 */
exports.deleteServiceType = async (req, res, next) => {
    try {
        const result = await serviceTypeService.deleteServiceType(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy loại dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            message: "Xóa loại dịch vụ thành công"
        });
    } catch (error) {
        next(error);
    }
};
