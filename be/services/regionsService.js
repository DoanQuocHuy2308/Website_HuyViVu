const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { regions } = initModels(sequelize);
const crypto = require("crypto");

exports.getAllRegions = async () => {
    return await regions.findAll();
};

exports.getRegionById = async (id) => {
    return await regions.findByPk(id);
};

exports.createRegion = async (data) => {
    data.id = crypto.randomUUID();
    return await regions.create(data);
};

exports.updateRegion = async (id, data) => {
    const region = await regions.findByPk(id);
    if (!region) return null;
    return await region.update(data);
};

exports.deleteRegion = async (id) => {
    const region = await regions.findByPk(id);
    if (!region) return false;
    await region.destroy();
    return true;
};
