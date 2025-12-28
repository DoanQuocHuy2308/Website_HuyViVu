const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('service_transport', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    service_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'services',
        key: 'id'
      }
    },
    transport_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    supplier_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'suppliers',
        key: 'id'
      }
    },
    departure_location: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    arrival_location: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    departure_time: {
      type: DataTypes.DATE,
      allowNull: false
    },
    arrival_time: {
      type: DataTypes.DATE,
      allowNull: false
    },
    total_seats: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    available_seats: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    seatType: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'service_transport',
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
        name: "IX_service_transport_service_id",
        using: "BTREE",
        fields: [
          { name: "service_id" },
        ]
      },
      {
        name: "IX_service_transport_supplier_id",
        using: "BTREE",
        fields: [
          { name: "supplier_id" },
        ]
      },
    ]
  });
};
