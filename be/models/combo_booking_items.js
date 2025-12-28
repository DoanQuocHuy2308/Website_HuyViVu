const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('combo_booking_items', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    combo_booking_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'combo_bookings',
        key: 'id'
      }
    },
    item_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    item_id: {
      type: DataTypes.STRING(64),
      allowNull: false
    },
    unit_price: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    total_price: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'combo_booking_items',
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
        name: "IX_combo_booking_items_combo_booking_id",
        using: "BTREE",
        fields: [
          { name: "combo_booking_id" },
        ]
      },
    ]
  });
};
