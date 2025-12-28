const favoriteToursService = require("../services/favoriteToursService");

/**
 * Get my favorite tours
 */
exports.getMyFavorites = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const favorites = await favoriteToursService.getMyFavorites(userId);

        res.status(200).json({
            success: true,
            message: "Lấy danh sách yêu thích thành công",
            data: favorites
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Add tour to favorites
 */
exports.addFavorite = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { tourId } = req.body;

        if (!tourId) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng cung cấp tourId"
            });
        }

        const favorite = await favoriteToursService.addFavorite(userId, tourId);

        res.status(201).json({
            success: true,
            message: "Đã thêm vào danh sách yêu thích",
            data: favorite
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Remove tour from favorites
 */
exports.removeFavorite = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { tourId } = req.params;

        const result = await favoriteToursService.removeFavorite(userId, tourId);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Tour chưa có trong danh sách yêu thích"
            });
        }

        res.status(200).json({
            success: true,
            message: "Đã xóa khỏi danh sách yêu thích"
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Check if tour is favorite
 */
exports.checkFavorite = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { tourId } = req.params;

        const isFavorite = await favoriteToursService.checkFavorite(userId, tourId);

        res.status(200).json({
            success: true,
            isFavorite: isFavorite
        });
    } catch (error) {
        next(error);
    }
};
