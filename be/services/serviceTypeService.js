const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { service_type } = initModels(sequelize);
const crypto = require("crypto");

/**
 * Get all service types
 */
exports.getAllServiceTypes = async () => {
    return await service_type.findAll({
        order: [['name', 'ASC']]
    });
};

/**
 * Get service type by ID
 */
exports.getServiceTypeById = async (id) => {
    return await service_type.findByPk(id);
};

/**
 * Create new service type
 */
exports.createServiceType = async (data) => {
    data.id = crypto.randomUUID();
    return await service_type.create(data);
};

/**
 * Update service type
 */
exports.updateServiceType = async (id, data) => {
    const type = await service_type.findByPk(id);
    if (!type) return null;
    
    return await type.update(data);
};

/**
 * Delete service type
 */
exports.deleteServiceType = async (id) => {
    const type = await service_type.findByPk(id);
    if (!type) return null;
    
    await type.destroy();
    return true;
};
