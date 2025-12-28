const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { user_vouchers, vouchers } = initModels(sequelize);
const crypto = require("crypto");

exports.getUserVouchers = async (userId) => {
  return await user_vouchers.findAll({
    where: { user_id: userId },
    include: [{ model: vouchers, as: "voucher" }],
  });
};

exports.saveUserVoucher = async (userId, voucherId) => {
  const data = {
    id: crypto.randomUUID(),
    user_id: userId,
    voucher_id: voucherId,
    status: "Active",
    used_at: null,
  };

  // Create the user voucher record
  const userVoucher = await user_vouchers.create(data);

  // Increment the voucher's used_count
  const voucher = await vouchers.findByPk(voucherId);
  if (voucher) {
    await voucher.update({
      used_count: voucher.used_count + 1,
    });
  }

  return userVoucher;
};

exports.claimVoucher = async (userId, code) => {
  const voucher = await vouchers.findOne({ where: { code: code } });
  if (!voucher) return false;

  const userVoucher = await user_vouchers.create({
    id: crypto.randomUUID(),
    user_id: userId,
    voucher_id: voucher.id,
    status: "Active",
    used_at: null,
  });

  // Increment the voucher's used_count
  await voucher.update({
    used_count: voucher.used_count + 1,
  });

  return userVoucher;
};

exports.deleteUserVoucher = async (id) => {
  const userVoucher = await user_vouchers.findByPk(id);
  if (!userVoucher) return false;
  await userVoucher.destroy();
  return true;
};

// Check if user already has this voucher
exports.checkUserHasVoucher = async (userId, voucherId) => {
  const existing = await user_vouchers.findOne({
    where: { user_id: userId, voucher_id: voucherId },
  });
  return !!existing;
};

exports.checkUserHasVoucherByCode = async (userId, code) => {
  const existing = await user_vouchers.findOne({
    where: { user_id: userId, code: code },
  });
  return existing;
};
