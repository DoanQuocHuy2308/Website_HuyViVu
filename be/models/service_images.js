const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "service_images",
    {
      id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        defaultValue: Sequelize.Sequelize.fn("uuid"),
        primaryKey: true,
      },
      service_id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        references: {
          model: "services",
          key: "id",
        },
      },
      image_url: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "service_images",
      timestamps: false,
      indexes: [
        {
          name: "PRIMARY",
          unique: true,
          using: "BTREE",
          fields: [{ name: "id" }],
        },
        {
          name: "IX_service_images_service_id",
          using: "BTREE",
          fields: [{ name: "service_id" }],
        },
      ],
    }
  );
};
