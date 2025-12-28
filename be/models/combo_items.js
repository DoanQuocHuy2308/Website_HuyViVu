const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('combo_items', {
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
    item_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    item_id: {
      type: DataTypes.STRING(64),
      allowNull: false
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'combo_items',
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
        name: "IX_combo_items_combo_id",
        using: "BTREE",
        fields: [
          { name: "combo_id" },
        ]
      },
    ]
  });
};
