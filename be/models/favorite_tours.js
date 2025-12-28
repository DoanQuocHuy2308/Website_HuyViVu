const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "favorite_tours",
    {
      id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        defaultValue: Sequelize.Sequelize.fn("uuid"),
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },
      tour_id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        references: {
          model: "tour",
          key: "id",
        },
      },
    },
    {
      sequelize,
      tableName: "favorite_tours",
      timestamps: false,
      indexes: [
        {
          name: "PRIMARY",
          unique: true,
          using: "BTREE",
          fields: [{ name: "id" }],
        },
      ],
    }
  );
};
