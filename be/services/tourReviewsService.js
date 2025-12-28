const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_reviews, users } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

exports.getReviewsByTourId = async (tourId) => {
    return await tour_reviews.findAll({
        where: { tour_id: tourId },
        include: [
            {
                model: users,
                as: 'user',
                attributes: ['id', 'name', 'avatar', 'email'] // Adjust attributes based on User model
            }
        ],
        order: [['id', 'DESC']] // or created_at if available, but ID is UUID.
        // If timestamps were true, we'd sort by createdAt. 
        // UUIDs are not time-ordered. 
        // Limitations: No Date field in review model visible in analysis?
        // Checked model: timestamps: false, and no created_at field. 
        // Result is arbitrary order unless we add a date field or rely on UUID v7 (but we use randomUUID).
        // I will just return as is for now.
    });
};

exports.getReviewById = async (id) => {
    return await tour_reviews.findByPk(id);
};

exports.createReview = async (data) => {
    data.id = crypto.randomUUID();
    return await tour_reviews.create(data);
};

exports.updateReview = async (id, data, newImage) => {
    const review = await tour_reviews.findByPk(id);
    if (!review) return null;

    // If new image provided, delete old one if exists
    if (newImage) {
        deleteFile(review.images); // images is just a string path now
        data.images = newImage;
    }

    return await review.update(data);
};

exports.deleteReview = async (id) => {
    const review = await tour_reviews.findByPk(id);
    if (!review) return false;

    // Delete image
    deleteFile(review.images);

    await review.destroy();
    return true;
};
