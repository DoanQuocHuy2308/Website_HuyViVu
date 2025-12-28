const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { destinations, regions } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

exports.getAllDestinations = async () => {
    return await destinations.findAll({
        include: [{
            model: regions,
            as: 'region'
        }]
    });
};

exports.getDestinationById = async (id) => {
    return await destinations.findByPk(id, {
        include: [{
            model: regions,
            as: 'region'
        }]
    });
};

exports.createDestination = async (data) => {
    data.id = crypto.randomUUID();
    return await destinations.create(data);
};

exports.updateDestination = async (id, data) => {
    const destination = await destinations.findByPk(id);
    if (destination) {
        if (!data || Object.keys(data).length === 0) {
            return destination;
        }

        // Handle image update: if new image is provided, delete the old one
        if (data.image && destination.image && data.image !== destination.image) {
            deleteFile(destination.image);
        }

        return await destination.update(data);
    }
    return null;
};

exports.deleteDestination = async (id) => {
    const destination = await destinations.findByPk(id);
    if (destination) {
        // Delete image file if it exists
        if (destination.image) {
            deleteFile(destination.image);
        }
        await destination.destroy();
        return true;
    }
    return false;
};
