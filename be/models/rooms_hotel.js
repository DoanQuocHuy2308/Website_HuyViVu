const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('rooms_hotel', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    service_hotel_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'service_hotel',
        key: 'id'
      }
    },
    room_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    bed_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'rooms_hotel',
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
        name: "IX_rooms_hotel_service_hotel_id",
        using: "BTREE",
        fields: [
          { name: "service_hotel_id" },
        ]
      },
    ]
  });
};
