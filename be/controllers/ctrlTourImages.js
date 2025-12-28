const tourImagesService = require("../services/tourImagesService");

exports.getAllImages = async (req, res, next) => {
    try {
        const images = await tourImagesService.getAllImages();
        res.status(200).json({
            success: true,
            message: "Lấy tất cả ảnh thành công",
            data: images
        });
    } catch (error) {
        next(error);
    }
};

exports.getImages = async (req, res, next) => {
    try {
        const images = await tourImagesService.getImagesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách ảnh theo tour thành công",
            data: images
        });
    } catch (error) {
        next(error);
    }
};

exports.addImages = async (req, res, next) => {
    try {
        const imagePaths = req.files ? req.files.map(file => "/images/" + file.filename) : [];
        if (imagePaths.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng upload ít nhất 1 ảnh",
                data: null
            });
        }
        
        const newImages = await tourImagesService.addImages(req.params.tourId, imagePaths);
        res.status(201).json({
            success: true,
            message: "Thêm ảnh thành công",
            data: newImages
        });
    } catch (error) {
        next(error);
    }
};

exports.updateImage = async (req, res, next) => {
    try {
        const imagePath = req.file ? "/images/" + req.file.filename : null;
        if (!imagePath) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng upload ảnh mới",
                data: null
            });
        }

        const updatedImage = await tourImagesService.updateImage(req.params.id, imagePath);
        if (!updatedImage) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy ảnh",
                data: null
            });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật ảnh thành công",
            data: updatedImage
        });
    } catch (error) {
        next(error);
    }
};

exports.updateAllImages = async (req, res, next) => {
    try {
        const imagePaths = req.files ? req.files.map(file => "/images/" + file.filename) : [];
        // Might be valid to update to an empty set, but usually update implies replacing with *something*.
        // If the intent is to clear all, use delete-all. 
        // I will assume at least 1 file is needed to "update" images.
        if (imagePaths.length === 0) {
             return res.status(400).json({
                success: false,
                message: "Vui lòng upload ít nhất 1 ảnh để cập nhật toàn bộ",
                data: null
            });
        }

        const updatedImages = await tourImagesService.updateAllImages(req.params.tourId, imagePaths);
        res.status(200).json({
            success: true,
            message: "Cập nhật toàn bộ ảnh cho tour thành công",
            data: updatedImages
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteImage = async (req, res, next) => {
    try {
        const success = await tourImagesService.deleteImage(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy ảnh để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa ảnh thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteAllImages = async (req, res, next) => {
    try {
        const success = await tourImagesService.deleteAllImagesByTourId(req.params.tourId);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy ảnh nào cho tour này để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa tất cả ảnh của tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
