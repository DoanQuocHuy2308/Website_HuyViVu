const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_schedules } = initModels(sequelize);
const crypto = require("crypto");

exports.getSchedulesByTourId = async (tourId) => {
    return await tour_schedules.findAll({
        where: { tour_id: tourId },
        order: [['day_number', 'ASC']]
    });
};

exports.createSchedule = async (tourId, data) => {
    data.id = crypto.randomUUID();
    data.tour_id = tourId;
    return await tour_schedules.create(data);
};

exports.updateSchedule = async (id, data) => {
    const schedule = await tour_schedules.findByPk(id);
    if (!schedule) return null;
    return await schedule.update(data);
};

exports.deleteSchedule = async (id) => {
    const schedule = await tour_schedules.findByPk(id);
    if (!schedule) return false;
    await schedule.destroy();
    return true;
};

exports.deleteAllSchedulesByTourId = async (tourId) => {
    await tour_schedules.destroy({
        where: { tour_id: tourId }
    });
    return true;
};
