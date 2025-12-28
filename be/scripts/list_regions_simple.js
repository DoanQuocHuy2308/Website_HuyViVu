const { sequelize } = require("../config/database");
const initModels = require("../models/init-models");
const { regions } = initModels(sequelize);

async function listRegions() {
  try {
    await sequelize.authenticate();

    const allRegions = await regions.findAll();
    console.log("--- REGIONS LIST ---");
    allRegions.forEach((r) => console.log(r.name));
    console.log("--------------------");
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await sequelize.close();
  }
}

listRegions();
