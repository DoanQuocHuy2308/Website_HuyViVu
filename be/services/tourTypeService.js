const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_type } = initModels(sequelize);
const crypto = require("crypto");

exports.getAllTourTypes = async () => {
    return await tour_type.findAll();
};

exports.getTourTypeById = async (id) => {
    return await tour_type.findByPk(id);
};

exports.createTourType = async (data) => {
    data.id = crypto.randomUUID();
    return await tour_type.create(data);
};

exports.updateTourType = async (id, data) => {
    const type = await tour_type.findByPk(id);
    if (!type) return null;
    return await type.update(data);
};

exports.deleteTourType = async (id) => {
    const type = await tour_type.findByPk(id);
    if (!type) return false;
    await type.destroy();
    return true;
};
