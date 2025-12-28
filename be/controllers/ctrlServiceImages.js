const serviceImagesService = require("../services/serviceImagesService");

/**
 * Get images by service ID
 */
exports.getImagesByServiceId = async (req, res, next) => {
    try {
        const images = await serviceImagesService.getImagesByServiceId(req.params.serviceId);
        res.status(200).json({
            success: true,
            data: images
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Add images to service
 */
exports.addServiceImages = async (req, res, next) => {
    try {
        const serviceId = req.body.serviceId || req.params.serviceId;
        if (!serviceId) {
            return res.status(400).json({ success: false, message: "Thiếu serviceId" });
        }

        const images = await serviceImagesService.addServiceImages(serviceId, req.files);
        res.status(201).json({
            success: true,
            message: "Thêm ảnh thành công",
            data: images
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update specific image
 */
exports.updateServiceImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Vui lòng upload ảnh mới" });
        }

        const image = await serviceImagesService.updateServiceImage(req.params.id, req.file);
        
        if (!image) {
            return res.status(404).json({ success: false, message: "Không tìm thấy ảnh" });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật ảnh thành công",
            data: image
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete specific image
 */
exports.deleteServiceImage = async (req, res, next) => {
    try {
        const result = await serviceImagesService.deleteServiceImage(req.params.id);
        if (!result) {
            return res.status(404).json({ success: false, message: "Không tìm thấy ảnh" });
        }
        res.status(200).json({
            success: true,
            message: "Xóa ảnh thành công"
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete all images by service ID
 */
exports.deleteImagesByServiceId = async (req, res, next) => {
    try {
        await serviceImagesService.deleteImagesByServiceId(req.params.serviceId);
        res.status(200).json({
            success: true,
            message: "Xóa tất cả ảnh của dịch vụ thành công"
        });
    } catch (error) {
        next(error);
    }
};
