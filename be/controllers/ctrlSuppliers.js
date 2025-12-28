const suppliersService = require("../services/suppliersService");

/**
 * Get all suppliers
 */
exports.getAllSuppliers = async (req, res, next) => {
    try {
        const suppliers = await suppliersService.getAllSuppliers();

        res.status(200).json({
            success: true,
            message: "Lấy danh sách nhà cung cấp thành công",
            data: suppliers
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get supplier by ID
 */
exports.getSupplierById = async (req, res, next) => {
    try {
        const supplier = await suppliersService.getSupplierById(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy nhà cung cấp"
            });
        }

        res.status(200).json({
            success: true,
            data: supplier
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create new supplier
 */
exports.createSupplier = async (req, res, next) => {
    try {
        const supplier = await suppliersService.createSupplier(req.body);

        res.status(201).json({
            success: true,
            message: "Tạo nhà cung cấp thành công",
            data: supplier
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update supplier
 */
exports.updateSupplier = async (req, res, next) => {
    try {
        const supplier = await suppliersService.updateSupplier(req.params.id, req.body);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy nhà cung cấp"
            });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật nhà cung cấp thành công",
            data: supplier
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete supplier
 */
exports.deleteSupplier = async (req, res, next) => {
    try {
        const result = await suppliersService.deleteSupplier(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy nhà cung cấp"
            });
        }

        res.status(200).json({
            success: true,
            message: "Xóa nhà cung cấp thành công"
        });
    } catch (error) {
        next(error);
    }
};
