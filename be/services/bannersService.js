const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { banners } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

/**
 * Get all active banners for display
 */
exports.getAllActiveBanners = async () => {
    const today = new Date();
    return await banners.findAll({
        where: {
            is_active: true,
        },
        order: [['display_order', 'ASC']]
    });
};

/**
 * Get all banners (Admin)
 */
exports.getAllBanners = async () => {
    return await banners.findAll({
        order: [['display_order', 'ASC']]
    });
};

/**
 * Get banner by ID
 */
exports.getBannerById = async (id) => {
    return await banners.findByPk(id);
};

/**
 * Create new banner
 */
exports.createBanner = async (data) => {
    data.id = crypto.randomUUID();
    return await banners.create(data);
};

/**
 * Update banner
 */
exports.updateBanner = async (id, data, newImageFile = null) => {
    const banner = await banners.findByPk(id);
    if (!banner) {
        if (newImageFile) deleteFile(newImageFile.filename);
        return null;
    }

    try {
        if (newImageFile) {
            if (banner.image_url) {
                deleteFile(banner.image_url);
            }
            data.image_url = `/images/${newImageFile.filename}`;
        }

        return await banner.update(data);
    } catch (error) {
        if (newImageFile) deleteFile(newImageFile.filename);
        throw error;
    }
};

/**
 * Delete banner
 */
exports.deleteBanner = async (id) => {
    const banner = await banners.findByPk(id);
    if (!banner) return null;

    if (banner.image_url) {
        deleteFile(banner.image_url);
    }
    await banner.destroy();
    return true;
};
