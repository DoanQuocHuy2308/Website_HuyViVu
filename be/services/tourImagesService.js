const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_images } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

exports.getAllImages = async () => {
    return await tour_images.findAll();
};

exports.getImagesByTourId = async (tourId) => {
    return await tour_images.findAll({
        where: { tour_id: tourId }
    });
};

exports.addImages = async (tourId, imagePaths) => {
    if (!imagePaths || imagePaths.length === 0) return [];
    
    const imagesData = imagePaths.map(path => ({
        id: crypto.randomUUID(),
        tour_id: tourId,
        image_url: path
    }));
    
    return await tour_images.bulkCreate(imagesData);
};

exports.updateImage = async (id, newImagePath) => {
    const image = await tour_images.findByPk(id);
    if (!image) return null;

    // Delete old physical file
    deleteFile(image.image_url);

    // Update with new path
    return await image.update({ image_url: newImagePath });
};

exports.updateAllImages = async (tourId, newImagePaths) => {
    const t = await sequelize.transaction();
    try {
        // Find existing images to delete files
        const oldImages = await tour_images.findAll({ where: { tour_id: tourId } });
        for (const img of oldImages) {
            deleteFile(img.image_url);
        }

        // Delete old records
        await tour_images.destroy({ where: { tour_id: tourId }, transaction: t });

        // Create new records
        if (newImagePaths && newImagePaths.length > 0) {
            const imagesData = newImagePaths.map(path => ({
                id: crypto.randomUUID(),
                tour_id: tourId,
                image_url: path
            }));
            await tour_images.bulkCreate(imagesData, { transaction: t });
        }

        await t.commit();
        return await this.getImagesByTourId(tourId);
    } catch (error) {
        await t.rollback();
        throw error;
    }
};

exports.deleteImage = async (id) => {
    const image = await tour_images.findByPk(id);
    if (!image) return false;

    deleteFile(image.image_url);
    await image.destroy();
    return true;
};

exports.deleteAllImagesByTourId = async (tourId) => {
    const images = await tour_images.findAll({ where: { tour_id: tourId } });
    if (!images || images.length === 0) return false;

    for (const img of images) {
        deleteFile(img.image_url);
    }

    await tour_images.destroy({ where: { tour_id: tourId } });
    return true;
};
