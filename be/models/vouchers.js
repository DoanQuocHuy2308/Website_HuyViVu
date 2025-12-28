const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('vouchers', {
    id: {
      type: DataTypes.STRING(64),
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('uuid'),
      primaryKey: true
    },
    code: {
      type: DataTypes.STRING(450),
      allowNull: false,
      unique: "IX_vouchers_code"
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: {
      type: DataTypes.STRING(512),
      allowNull: false
    },
    discount_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    discount_value: {
      type: DataTypes.DECIMAL(18,2),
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
    total_count: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    used_count: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'vouchers',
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
        name: "IX_vouchers_code",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "code", length: 255 },
        ]
      },
    ]
  });
};
