const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tour_prices', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    departure_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'tour_departures',
        key: 'id'
      }
    },
    customer_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    age_from: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    age_to: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    price_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    value: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    description: {
      type: DataTypes.STRING(512),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'tour_prices',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "IX_tour_prices_departure_id",
        using: "BTREE",
        fields: [
          { name: "departure_id" },
        ]
      },
    ]
  });
};
