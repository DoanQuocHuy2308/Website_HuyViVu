const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { suppliers } = initModels(sequelize);
const crypto = require("crypto");

/**
 * Get all suppliers
 */
exports.getAllSuppliers = async () => {
    return await suppliers.findAll({
        order: [['name', 'ASC']]
    });
};

/**
 * Get supplier by ID
 */
exports.getSupplierById = async (id) => {
    return await suppliers.findByPk(id);
};

/**
 * Create new supplier
 */
exports.createSupplier = async (data) => {
    data.id = crypto.randomUUID();
    return await suppliers.create(data);
};

/**
 * Update supplier
 */
exports.updateSupplier = async (id, data) => {
    const supplier = await suppliers.findByPk(id);
    if (!supplier) return null;
    
    return await supplier.update(data);
};

/**
 * Delete supplier
 */
exports.deleteSupplier = async (id) => {
    const supplier = await suppliers.findByPk(id);
    if (!supplier) return null;
    
    await supplier.destroy();
    return true;
};
