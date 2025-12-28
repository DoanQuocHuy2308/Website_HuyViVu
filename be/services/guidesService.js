const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { guides, users } = initModels(sequelize);
const crypto = require("crypto");

exports.getAllGuides = async () => {
    return await guides.findAll({
        include: [{
            model: users,
            as: 'user',
            attributes: ['id', 'name', 'avatar', 'email', 'phone']
        }]
    });
};

exports.getGuideById = async (id) => {
    return await guides.findByPk(id, {
        include: [{
            model: users,
            as: 'user',
            attributes: ['id', 'name', 'avatar', 'email', 'phone']
        }]
    });
};

exports.createGuide = async (data) => {
    data.id = crypto.randomUUID();
    return await guides.create(data);
};

exports.updateGuide = async (id, data) => {
    const guide = await guides.findByPk(id);
    if (!guide) return null;
    return await guide.update(data);
};

exports.deleteGuide = async (id) => {
    const guide = await guides.findByPk(id);
    if (!guide) return false;
    await guide.destroy();
    return true;
};
