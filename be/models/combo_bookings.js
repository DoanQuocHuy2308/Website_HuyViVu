const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('combo_bookings', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    combo_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'combo',
        key: 'id'
      }
    },
    user_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    booking_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    total_price: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    discount_amount: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: true
    },
    final_price: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    voucher_id: {
      type: DataTypes.STRING(64),
      allowNull: true,
      references: {
        model: 'vouchers',
        key: 'id'
      }
    },
    payment_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'payments',
        key: 'id'
      }
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    notes: {
      type: DataTypes.STRING(512),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'combo_bookings',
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
        name: "IX_combo_bookings_combo_id",
        using: "BTREE",
        fields: [
          { name: "combo_id" },
        ]
      },
      {
        name: "IX_combo_bookings_payment_id",
        using: "BTREE",
        fields: [
          { name: "payment_id" },
        ]
      },
      {
        name: "IX_combo_bookings_user_id",
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "IX_combo_bookings_voucher_id",
        using: "BTREE",
        fields: [
          { name: "voucher_id" },
        ]
      },
    ]
  });
};
