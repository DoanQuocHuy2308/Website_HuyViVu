const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_departures } = initModels(sequelize);
const crypto = require("crypto");

exports.getDeparturesByTourId = async (tourId) => {
    return await tour_departures.findAll({
        where: { tour_id: tourId },
        order: [['departure_date', 'ASC']]
    });
};

exports.createDeparture = async (tourId, data) => {
    data.id = crypto.randomUUID();
    data.tour_id = tourId;
    return await tour_departures.create(data);
};

exports.updateDeparture = async (id, data) => {
    const departure = await tour_departures.findByPk(id);
    if (!departure) return null;
    return await departure.update(data);
};

exports.deleteDeparture = async (id) => {
    const departure = await tour_departures.findByPk(id);
    if (!departure) return false;
    await departure.destroy();
    return true;
};

exports.deleteAllDeparturesByTourId = async (tourId) => {
    await tour_departures.destroy({
        where: { tour_id: tourId }
    });
    return true;
};
