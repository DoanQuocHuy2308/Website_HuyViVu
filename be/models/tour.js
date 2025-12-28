const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tour', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "IX_tour_name"
    },
    type_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'tour_type',
        key: 'id'
      }
    },
    destination_id_start: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'destinations',
        key: 'id'
      }
    },
    destination_id_end: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'destinations',
        key: 'id'
      }
    },
    description: {
      type: DataTypes.STRING(512),
      allowNull: false
    },
    duration_days: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    duration_nights: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    highlights: {
      type: DataTypes.STRING(512),
      allowNull: false
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'tour',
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
        name: "IX_tour_name",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "name" },
        ]
      },
      {
        name: "IX_tour_destination_id_end",
        using: "BTREE",
        fields: [
          { name: "destination_id_end" },
        ]
      },
      {
        name: "IX_tour_destination_id_start",
        using: "BTREE",
        fields: [
          { name: "destination_id_start" },
        ]
      },
      {
        name: "IX_tour_type_id",
        using: "BTREE",
        fields: [
          { name: "type_id" },
        ]
      },
    ]
  });
};
