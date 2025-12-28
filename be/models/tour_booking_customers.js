const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tour_booking_customers', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    booking_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'booking_tour',
        key: 'id'
      }
    },
    full_name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    birthday: {
      type: DataTypes.DATE,
      allowNull: false
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    gender: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    price_applied: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    tour_price_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'tour_prices',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'tour_booking_customers',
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
        name: "IX_tour_booking_customers_booking_id",
        using: "BTREE",
        fields: [
          { name: "booking_id" },
        ]
      },
      {
        name: "IX_tour_booking_customers_tour_price_id",
        using: "BTREE",
        fields: [
          { name: "tour_price_id" },
        ]
      },
    ]
  });
};
