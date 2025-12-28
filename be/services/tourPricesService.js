const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_prices, tour_departures } = initModels(sequelize);
const crypto = require("crypto");

exports.getPricesByDepartureId = async (departureId) => {
    return await tour_prices.findAll({
        where: { departure_id: departureId },
        order: [['age_from', 'ASC']]
    });
};

exports.createPrice = async (departureId, data) => {
    data.id = crypto.randomUUID();
    data.departure_id = departureId;
    return await tour_prices.create(data);
};

exports.updatePrice = async (id, data) => {
    const price = await tour_prices.findByPk(id);
    if (!price) return null;
    return await price.update(data);
};

exports.deletePrice = async (id) => {
    const price = await tour_prices.findByPk(id);
    if (!price) return false;
    await price.destroy();
    return true;
};

exports.getEffectivePrice = async (priceId) => {
    // Helper to calculate effective price (Amount to pay)
    const priceRule = await tour_prices.findByPk(priceId, {
        include: [{ model: tour_departures, as: 'departure' }]
    });

    if (!priceRule) return null;

    if (priceRule.price_type === 'Percent') {
        const adultPrice = priceRule.departure.adult_price;
        return (priceRule.value / 100) * adultPrice;
    } else {
        return priceRule.value;
    }
};
