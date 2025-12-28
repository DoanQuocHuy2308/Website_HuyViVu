const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { vouchers } = initModels(sequelize);
const crypto = require("crypto");

exports.getAllVouchers = async () => {
  return await vouchers.findAll();
};

exports.getVoucherById = async (id) => {
  return await vouchers.findByPk(id);
};

exports.getVoucherByCode = async (code) => {
  return await vouchers.findOne({ where: { code: code } });
};

exports.createVoucher = async (data) => {
  data.id = crypto.randomUUID();
  data.used_count = 0; // Initialize
  return await vouchers.create(data);
};

exports.updateVoucher = async (id, data) => {
  const voucher = await vouchers.findByPk(id);
  if (!voucher) return null;
  return await voucher.update(data);
};

exports.deleteVoucher = async (id) => {
  const voucher = await vouchers.findByPk(id);
  if (!voucher) return false;
  await voucher.destroy();
  return true;
};

