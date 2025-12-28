const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { service_images } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

/**
 * Get images by service ID
 */
exports.getImagesByServiceId = async (serviceId) => {
    return await service_images.findAll({
        where: { service_id: serviceId }
    });
};

/**
 * Add images to service
 */
exports.addServiceImages = async (serviceId, files = []) => {
    if (!files || files.length === 0) return [];

    const transaction = await sequelize.transaction();
    try {
        const imageRecords = files.map(file => ({
            id: crypto.randomUUID(),
            service_id: serviceId,
            image_url: `/images/${file.filename}`
        }));

        const createdImages = await service_images.bulkCreate(imageRecords, { transaction });
        await transaction.commit();
        return createdImages;
    } catch (error) {
        await transaction.rollback();
        // Clean up uploaded files
        files.forEach(file => deleteFile(file.filename));
        throw error;
    }
};

/**
 * Delete specific image
 */
exports.deleteServiceImage = async (id) => {
    const image = await service_images.findByPk(id);
    if (!image) return false;

    const imageUrl = image.image_url;
    await image.destroy();

    // Delete file
    if (imageUrl) deleteFile(imageUrl);
    return true;
};

/**
 * Delete all images by service ID
 */
exports.deleteImagesByServiceId = async (serviceId) => {
    const images = await service_images.findAll({
        where: { service_id: serviceId }
    });

    if (images.length === 0) return true;

    const transaction = await sequelize.transaction();
    try {
        await service_images.destroy({
            where: { service_id: serviceId },
            transaction
        });

        await transaction.commit();

        // Delete files
        images.forEach(img => {
            if (img.image_url) deleteFile(img.image_url);
        });

        return true;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

/**
 * Update specific image
 */
exports.updateServiceImage = async (id, file) => {
    if (!file) return null;

    const image = await service_images.findByPk(id);
    if (!image) {
        deleteFile(file.filename);
        return null;
    }

    try {
        if (image.image_url) {
            deleteFile(image.image_url);
        }
        await image.update({
            image_url: `/images/${file.filename}`
        });
        return image;
    } catch (error) {
        deleteFile(file.filename);
        throw error;
    }
};
