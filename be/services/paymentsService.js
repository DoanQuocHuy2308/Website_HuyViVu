const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { payments, users } = initModels(sequelize);
const crypto = require("crypto");

exports.getAllPayments = async () => {
  return await payments.findAll({
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone"],
      },
    ],
    order: [["id", "DESC"]],
  });
};

exports.getPaymentsByUserId = async (userId) => {
  return await payments.findAll({
    where: { user_id: userId },
    order: [["id", "DESC"]],
  });
};

exports.createPayment = async (data) => {
  data.id = crypto.randomUUID();
  data.status = "Pending"; // Default status
  return await payments.create(data);
};

exports.updatePayment = async (id, data) => {
  const payment = await payments.findByPk(id);
  if (!payment) return null;
  return await payment.update(data);
};

exports.deletePayment = async (id) => {
  const payment = await payments.findByPk(id);
  if (!payment) return false;
  await payment.destroy();
  return true;
};

exports.exportPaymentsToExcel = async () => {
  const ExcelJS = require("exceljs");
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Payments");

  // Define columns with Vietnamese headers
  worksheet.columns = [
    { header: "Mã giao dịch", key: "id", width: 38 },
    { header: "Tên khách hàng", key: "userName", width: 25 },
    { header: "Email", key: "userEmail", width: 30 },
    { header: "Số điện thoại", key: "userPhone", width: 15 },
    { header: "Số tiền", key: "amount", width: 15 },
    { header: "Phương thức", key: "method", width: 15 },
    { header: "Trạng thái", key: "status", width: 15 },
    { header: "Ngày tạo", key: "createdAt", width: 20 },
  ];

  // Style header row
  worksheet.getRow(1).font = { bold: true, size: 12 };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF9333EA" }, // Purple color
  };
  worksheet.getRow(1).font.color = { argb: "FFFFFFFF" };
  worksheet.getRow(1).alignment = { vertical: "middle", horizontal: "center" };

  // Get all payments with user data
  const paymentsList = await payments.findAll({
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });

  // Add data rows
  paymentsList.forEach((payment) => {
    worksheet.addRow({
      id: payment.id,
      userName: payment.user?.name || "N/A",
      userEmail: payment.user?.email || "N/A",
      userPhone: payment.user?.phone || "N/A",
      amount: Number(payment.amount).toLocaleString("vi-VN") + " VNĐ",
      method: payment.method,
      status: payment.status,
      createdAt: payment.createdAt
        ? new Date(payment.createdAt).toLocaleString("vi-VN")
        : "N/A",
    });
  });

  // Add borders to all cells
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  });

  // Calculate total amount
  const totalAmount = paymentsList.reduce(
    (sum, payment) => sum + Number(payment.amount),
    0
  );

  // Add empty row for spacing
  worksheet.addRow({});

  // Add total row
  const totalRow = worksheet.addRow({
    id: "",
    userName: "",
    userEmail: "",
    userPhone: "TỔNG CỘNG:",
    amount: totalAmount.toLocaleString("vi-VN") + " VNĐ",
    method: "",
    status: "",
    createdAt: "",
  });

  // Style total row
  totalRow.font = { bold: true, size: 12 };
  totalRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFFEF3C7" }, // Light yellow background
  };
  totalRow.alignment = { vertical: "middle", horizontal: "right" };

  // Make amount cell stand out
  const amountCell = totalRow.getCell("amount");
  amountCell.font = { bold: true, size: 13, color: { argb: "FF059669" } }; // Green color
  amountCell.alignment = { vertical: "middle", horizontal: "left" };

  // Generate buffer
  const buffer = await workbook.xlsx.writeBuffer();
  return buffer;
};
