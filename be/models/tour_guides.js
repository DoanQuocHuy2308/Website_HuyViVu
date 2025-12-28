const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tour_guides', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    tour_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'tour',
        key: 'id'
      }
    },
    guide_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      references: {
        model: 'guides',
        key: 'id'
      }
    },
    notes: {
      type: DataTypes.STRING(512),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'tour_guides',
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
        name: "IX_tour_guides_guide_id",
        using: "BTREE",
        fields: [
          { name: "guide_id" },
        ]
      },
      {
        name: "IX_tour_guides_tour_id",
        using: "BTREE",
        fields: [
          { name: "tour_id" },
        ]
      },
    ]
  });
};
