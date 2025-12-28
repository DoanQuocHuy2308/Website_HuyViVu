const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "booking_tour",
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
      departure_id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        references: {
          model: "tour_departures",
          key: "id",
        },
      },
      booking_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      adult_quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      child_quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      toddler_quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      infant_quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      total_price: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      discount_amount: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      final_price: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      voucher_id: {
        type: DataTypes.STRING(64),
        allowNull: true,
        references: {
          model: "vouchers",
          key: "id",
        },
      },
      payment_id: {
        type: DataTypes.STRING(64),
        allowNull: false,
        references: {
          model: "payments",
          key: "id",
        },
      },
      note: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "booking_tour",
      timestamps: false,
      indexes: [
        {
          name: "PRIMARY",
          unique: true,
          using: "BTREE",
          fields: [{ name: "id" }],
        },
        {
          name: "IX_booking_tour_departure_id",
          using: "BTREE",
          fields: [{ name: "departure_id" }],
        },
        {
          name: "IX_booking_tour_payment_id",
          using: "BTREE",
          fields: [{ name: "payment_id" }],
        },
        {
          name: "IX_booking_tour_tour_id",
          using: "BTREE",
          fields: [{ name: "tour_id" }],
        },
        {
          name: "IX_booking_tour_user_id",
          using: "BTREE",
          fields: [{ name: "user_id" }],
        },
        {
          name: "IX_booking_tour_voucher_id",
          using: "BTREE",
          fields: [{ name: "voucher_id" }],
        },
      ],
    }
  );
};
