const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const {
  favorite_tours,
  tour,
  tour_images,
  destinations,
  tour_departures,
  regions,
} = initModels(sequelize);
const crypto = require("crypto");

/**
 * Get user's favorite tours
 */
exports.getMyFavorites = async (userId) => {
  return await favorite_tours.findAll({
    where: { user_id: userId },
    include: [
      {
        model: tour,
        as: "tour",
        include: [
          {
            model: tour_images,
            as: "tour_images",
            limit: 1,
          },
          {
            model: destinations,
            as: "destination_id_start_destination",
          },
          {
            model: destinations,
            as: "destination_id_end_destination",
            include: [{ model: regions, as: "region" }],
          },
          {
            model: tour_departures,
            as: "tour_departures",
          },
        ],
      },
    ],
  });
};

/**
 * Add tour to favorites
 */
exports.addFavorite = async (userId, tourId) => {
  const existing = await favorite_tours.findOne({
    where: {
      user_id: userId,
      tour_id: tourId,
    },
  });

  if (existing) return existing;

  const favoriteData = {
    id: crypto.randomUUID(),
    user_id: userId,
    tour_id: tourId,
  };

  return await favorite_tours.create(favoriteData);
};

/**
 * Remove tour from favorites
 */
exports.removeFavorite = async (userId, tourId) => {
  const favorite = await favorite_tours.findOne({
    where: {
      user_id: userId,
      tour_id: tourId,
    },
  });

  if (!favorite) return false;

  await favorite.destroy();
  return true;
};

/**
 * Check if tour is favorite
 */
exports.checkFavorite = async (userId, tourId) => {
  const existing = await favorite_tours.findOne({
    where: {
      user_id: userId,
      tour_id: tourId,
    },
  });

  return !!existing;
};
