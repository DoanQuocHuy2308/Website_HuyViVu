const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { contacts } = initModels(sequelize);
const crypto = require("crypto");

/**
 * Create new contact
 */
exports.createContact = async (data) => {
    data.id = crypto.randomUUID();
    data.status = 'Pending';
    return await contacts.create(data);
};

/**
 * Get all contacts (Admin)
 */
exports.getAllContacts = async () => {
    return await contacts.findAll({
        order: [['id', 'DESC']] 
    });
};

/**
 * Get contact by ID (Admin)
 */
exports.getContactById = async (id) => {
    return await contacts.findByPk(id);
};

/**
 * Update contact status (Admin)
 */
exports.updateContactStatus = async (id, status) => {
    const contact = await contacts.findByPk(id);
    if (!contact) return null;

    return await contact.update({ status });
};

/**
 * Delete contact (Admin)
 */
exports.deleteContact = async (id) => {
    const contact = await contacts.findByPk(id);
    if (!contact) return false;

    await contact.destroy();
    return true;
};
