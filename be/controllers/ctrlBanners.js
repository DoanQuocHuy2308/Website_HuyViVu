const bannersService = require("../services/bannersService");

/**
 * Get all active banners (Public)
 */
exports.getAllActiveBanners = async (req, res, next) => {
    try {
        const banners = await bannersService.getAllActiveBanners();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách banner thành công",
            data: banners
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all banners (Admin)
 */
exports.getAllBanners = async (req, res, next) => {
    try {
        const banners = await bannersService.getAllBanners();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách banner thành công",
            data: banners
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get banner by ID
 */
exports.getBannerById = async (req, res, next) => {
    try {
        const banner = await bannersService.getBannerById(req.params.id);
        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy banner"
            });
        }
        res.status(200).json({
            success: true,
            data: banner
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create banner
 */
exports.createBanner = async (req, res, next) => {
    try {
        const data = req.body;
        if (req.file) {
            data.image_url = `/images/${req.file.filename}`;
        } else {
            return res.status(400).json({
                success: false,
                message: "Vui lòng upload hình ảnh cho banner"
            });
        }

        if (data.is_active) data.is_active = data.is_active === 'true';
        if (data.display_order) data.display_order = parseInt(data.display_order);

        const banner = await bannersService.createBanner(data);

        res.status(201).json({
            success: true,
            message: "Tạo banner thành công",
            data: banner
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update banner
 */
exports.updateBanner = async (req, res, next) => {
    try {
        const data = req.body;
        if (data.is_active !== undefined) data.is_active = data.is_active === 'true';
        if (data.display_order) data.display_order = parseInt(data.display_order);

        const banner = await bannersService.updateBanner(req.params.id, data, req.file);

        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy banner"
            });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật banner thành công",
            data: banner
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete banner
 */
exports.deleteBanner = async (req, res, next) => {
    try {
        const result = await bannersService.deleteBanner(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy banner"
            });
        }

        res.status(200).json({
            success: true,
            message: "Xóa banner thành công"
        });
    } catch (error) {
        next(error);
    }
};
