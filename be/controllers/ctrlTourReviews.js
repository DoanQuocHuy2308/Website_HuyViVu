const tourReviewsService = require("../services/tourReviewsService");

exports.getReviews = async (req, res, next) => {
    try {
        const reviews = await tourReviewsService.getReviewsByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách đánh giá thành công",
            data: reviews
        });
    } catch (error) {
        next(error);
    }
};

exports.createReview = async (req, res, next) => {
    try {
        const data = req.body;
        data.user_id = req.user.id; 
        if (req.file) {
            data.images = "/images/" + req.file.filename;
        } else {
            data.images = null;
        }

        const newReview = await tourReviewsService.createReview(data);
        res.status(201).json({
            success: true,
            message: "Đánh giá thành công",
            data: newReview
        });
    } catch (error) {
        next(error);
    }
};

exports.updateReview = async (req, res, next) => {
    try {
        const reviewId = req.params.id;
        const review = await tourReviewsService.getReviewById(reviewId);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy đánh giá",
                data: null
            });
        }

        // Check ownership or Admin role
        const isOwner = req.user.id === review.user_id;
        const isAdmin = req.user.role === 'Admin' || req.user.role === 'admin';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: "Bạn không có quyền sửa đánh giá này",
                data: null
            });
        }

        const data = req.body;
        let newImage = null;
        if (req.file) {
            newImage = "/images/" + req.file.filename;
        }

        const updatedReview = await tourReviewsService.updateReview(reviewId, data, newImage);
        res.status(200).json({
            success: true,
            message: "Cập nhật đánh giá thành công",
            data: updatedReview
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteReview = async (req, res, next) => {
    try {
        const reviewId = req.params.id;
        const review = await tourReviewsService.getReviewById(reviewId);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy đánh giá",
                data: null
            });
        }

        // Check ownership or Admin role
        const isOwner = req.user.id === review.user_id;
        const isAdmin = req.user.role === 'Admin' || req.user.role === 'admin';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: "Bạn không có quyền xóa đánh giá này",
                data: null
            });
        }

        await tourReviewsService.deleteReview(reviewId);
        res.status(200).json({
            success: true,
            message: "Xóa đánh giá thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
