const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('service_bookings', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    user_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    service_type_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'service_type',
        key: 'id'
      }
    },
    booking_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATE,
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
    },
    serviceid: {
      type: DataTypes.STRING(64),
      allowNull: true,
      references: {
        model: 'services',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'service_bookings',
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
        name: "IX_service_bookings_payment_id",
        using: "BTREE",
        fields: [
          { name: "payment_id" },
        ]
      },
      {
        name: "IX_service_bookings_service_type_id",
        using: "BTREE",
        fields: [
          { name: "service_type_id" },
        ]
      },
      {
        name: "IX_service_bookings_serviceid",
        using: "BTREE",
        fields: [
          { name: "serviceid" },
        ]
      },
      {
        name: "IX_service_bookings_user_id",
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "IX_service_bookings_voucher_id",
        using: "BTREE",
        fields: [
          { name: "voucher_id" },
        ]
      },
    ]
  });
};
