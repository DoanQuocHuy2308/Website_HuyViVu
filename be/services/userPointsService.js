const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { user_points } = initModels(sequelize);
const crypto = require("crypto");

exports.getPointsHistory = async (userId) => {
    return await user_points.findAll({
        where: { user_id: userId },
        order: [['id', 'DESC']] 
    });
};

exports.createTransaction = async (data) => {
    data.id = crypto.randomUUID();
    return await user_points.create(data);
};

exports.getCurrentBalance = async (userId) => {
    const sum = await user_points.sum('points', {
        where: { user_id: userId }
    });
    return sum || 0;
};
