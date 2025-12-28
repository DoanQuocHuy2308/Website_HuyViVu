const servicesService = require("../services/servicesService");

/**
 * Get all services
 */
exports.getAllServices = async (req, res, next) => {
    try {
        const list = await servicesService.getAllServices();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách dịch vụ thành công",
            data: list
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get service by ID
 */
exports.getServiceById = async (req, res, next) => {
    try {
        const service = await servicesService.getServiceById(req.params.id);
        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create service
 */
exports.createService = async (req, res, next) => {
    try {
        // req.files contains array of uploaded files
        const service = await servicesService.createService(req.body, req.files);

        res.status(201).json({
            success: true,
            message: "Tạo dịch vụ thành công",
            data: service
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update service
 */
exports.updateService = async (req, res, next) => {
    try {
        const service = await servicesService.updateService(req.params.id, req.body, req.files);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật dịch vụ thành công",
            data: service
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete service
 */
exports.deleteService = async (req, res, next) => {
    try {
        const result = await servicesService.deleteService(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy dịch vụ"
            });
        }

        res.status(200).json({
            success: true,
            message: "Xóa dịch vụ thành công"
        });
    } catch (error) {
        next(error);
    }
};

