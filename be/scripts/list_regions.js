const { sequelize } = require("../config/database");
const initModels = require("../models/init-models");
const { regions } = initModels(sequelize);

async function listRegions() {
  try {
    await sequelize.authenticate();
    console.log("Connected to database.");

    const allRegions = await regions.findAll();
    console.log("Regions:", JSON.stringify(allRegions, null, 2));
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await sequelize.close();
  }
}

listRegions();
