const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const {
  tour,
  tour_images,
  tour_type,
  destinations,
  tour_departures,
  tour_schedules,
  tour_notes,
  tour_prices,
  regions,
} = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

exports.getAllTours = async () => {
  return await tour.findAll({
    include: [
      { model: tour_images, as: "tour_images" },
      { model: tour_type, as: "type" },
      {
        model: destinations,
        as: "destination_id_start_destination",
        include: [{ model: regions, as: "region" }],
      },
      {
        model: destinations,
        as: "destination_id_end_destination",
        include: [{ model: regions, as: "region" }],
      },
      { model: tour_departures, as: "tour_departures" },
    ],
  });
};

exports.getTourById = async (id) => {
  return await tour.findByPk(id, {
    include: [
      { model: tour_images, as: "tour_images" },
      { model: tour_type, as: "type" },
      { model: destinations, as: "destination_id_start_destination" },
      { model: destinations, as: "destination_id_end_destination" },
      {
        model: tour_departures,
        as: "tour_departures",
        include: [{ model: tour_prices, as: "tour_prices" }],
      },
      { model: tour_schedules, as: "tour_schedules" },
      { model: tour_notes, as: "tour_notes" },
    ],
  });
};

exports.createTour = async (tourData, imagePaths) => {
  const t = await sequelize.transaction();
  try {
    tourData.id = crypto.randomUUID();
    const newTour = await tour.create(tourData, { transaction: t });

    if (imagePaths && imagePaths.length > 0) {
      const imagesData = imagePaths.map((path) => ({
        id: crypto.randomUUID(),
        tour_id: newTour.id,
        image_url: path,
      }));
      await tour_images.bulkCreate(imagesData, { transaction: t });
    }

    await t.commit();
    return newTour;
  } catch (error) {
    await t.rollback();
    throw error;
  }
};

exports.updateTour = async (id, tourData, newImagePaths) => {
  const t = await sequelize.transaction();
  try {
    const existingTour = await tour.findByPk(id);
    if (!existingTour) {
      await t.commit();
      return null;
    }

    await existingTour.update(tourData, { transaction: t });

    // If new images are provided, delete old ones and matching files
    if (newImagePaths && newImagePaths.length > 0) {
      // Find existing images to delete files
      const oldImages = await tour_images.findAll({ where: { tour_id: id } });
      for (const img of oldImages) {
        deleteFile(img.image_url);
      }

      // Delete old records
      await tour_images.destroy({ where: { tour_id: id }, transaction: t });

      // Create new records
      const imagesData = newImagePaths.map((path) => ({
        id: crypto.randomUUID(),
        tour_id: id,
        image_url: path,
      }));
      await tour_images.bulkCreate(imagesData, { transaction: t });
    }

    await t.commit();
    return await this.getTourById(id);
  } catch (error) {
    await t.rollback();
    throw error;
  }
};

exports.deleteTour = async (id) => {
  const existingTour = await tour.findByPk(id);
  if (!existingTour) return false;

  // Delete associated images
  const images = await tour_images.findAll({ where: { tour_id: id } });
  for (const img of images) {
    deleteFile(img.image_url);
  }

  await tour_images.destroy({ where: { tour_id: id } });
  await existingTour.destroy();

  return true;
};
