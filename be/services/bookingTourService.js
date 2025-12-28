const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { Op } = require("sequelize");
const crypto = require("crypto");
const vietqr = require("../utils/vietqr");
const emailService = require("../utils/emailService");
const { exportBookingToExcel } = require("../utils/excelExport");

const {
  booking_tour,
  tour_booking_customers,
  tour,
  tour_departures,
  tour_prices,
  tour_images,
  vouchers,
  payments,
  users,
} = initModels(sequelize);

/**
 * Calculate total price for all customers
 */
exports.calculateTotalPrice = async (customers, departureId) => {
  // Get departure to get adult_price
  const departure = await tour_departures.findByPk(departureId);
  if (!departure) throw new Error("Không tìm thấy chuyến đi");

  const adultPrice = Number(departure.adult_price);
  let total = 0;
  const customersWithPrice = [];

  for (const customer of customers) {
    // Find price rule based on age
    const priceRule = await tour_prices.findOne({
      where: {
        departure_id: departureId,
        [Op.and]: [
          { age_from: { [Op.lte]: customer.age } },
          { age_to: { [Op.gte]: customer.age } },
        ],
      },
    });

    if (!priceRule) {
      throw new Error(`Không tìm thấy quy tắc giá cho độ tuổi ${customer.age}`);
    }

    // Calculate price based on type
    let customerPrice;
    if (priceRule.price_type === "Percent") {
      customerPrice = adultPrice * (priceRule.value / 100);
    } else {
      customerPrice = Number(priceRule.value);
    }

    total += customerPrice;
    customersWithPrice.push({
      ...customer,
      price_applied: customerPrice,
      tour_price_id: priceRule.id,
    });
  }

  return { total, customersWithPrice };
};

/**
 * Apply voucher discount
 */
exports.applyVoucher = async (total, voucherCode, userId) => {
  if (!voucherCode) return { discount: 0, voucherId: null };

  const voucher = await vouchers.findOne({ where: { code: voucherCode } });
  if (!voucher) throw new Error("Mã giảm giá không tồn tại");

  // Validate voucher
  if (voucher.status !== "Active")
    throw new Error("Mã giảm giá không khả dụng");

  const now = new Date();
  if (now < new Date(voucher.start_date) || now > new Date(voucher.end_date)) {
    throw new Error("Mã giảm giá đã hết hạn hoặc chưa bắt đầu");
  }

  if (voucher.used_count >= voucher.total_count) {
    throw new Error("Mã giảm giá đã hết lượt sử dụng");
  }

  // Calculate discount
  let discount;
  if (voucher.discount_type === "Percent") {
    discount = total * (Number(voucher.discount_value) / 100);
  } else {
    discount = Number(voucher.discount_value);
  }

  // Ensure discount doesn't exceed total
  discount = Math.min(discount, total);

  return { discount, voucherId: voucher.id };
};

/**
 * Create booking with customers and payment
 */
exports.createBooking = async (data) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      tour_id,
      departure_id,
      customers,
      voucher_code,
      payment_method,
      user_id,
      adult_quantity,
      child_quantity,
      toddler_quantity,
      infant_quantity,
      note,
      transaction_code,
    } = data;

    // Validate tour and departure
    const tourData = await tour.findByPk(tour_id);
    if (!tourData) throw new Error("Không tìm thấy tour");

    const departure = await tour_departures.findByPk(departure_id);
    if (!departure) throw new Error("Không tìm thấy chuyến đi");

    const seatsNeeded = customers.filter((c) => c.age >= 2).length;

    if (departure.available_seats < seatsNeeded) {
      throw new Error(
        `Chuyến đi chỉ còn ${departure.available_seats} chỗ trống. Vui lòng chọn chuyến khác hoặc giảm số lượng người.`
      );
    }

    const { total, customersWithPrice } = await this.calculateTotalPrice(
      customers,
      departure_id
    );

    const { discount, voucherId } = await this.applyVoucher(
      total,
      voucher_code,
      user_id
    );
    const finalPrice = total - discount;

    const paymentData = {
      id: crypto.randomUUID(),
      user_id,
      amount: finalPrice,
      method: payment_method,
      status: payment_method === "Pay Later" ? "Pending" : "Pending",
      transaction_code: transaction_code || null,
    };

    const payment = await payments.create(paymentData, { transaction });

    let paymentInfo = {};
    if (payment_method === "QR Code") {
      const bankInfo = vietqr.getBankInfo();
      const qrUrl = await vietqr.generateQRCode({
        accountNo: bankInfo.accountNo,
        accountName: bankInfo.accountName,
        bankCode: bankInfo.bankCode,
        amount: finalPrice,
        description:
          transaction_code || `Thanh toan tour ${bankInfo.description}`,
      });
      paymentInfo = { qrUrl, bankInfo };
    } else if (payment_method === "Bank Transfer") {
      paymentInfo = { bankInfo: vietqr.getBankInfo() };
    }

    const bookingData = {
      id: crypto.randomUUID(),
      user_id,
      tour_id,
      departure_id,
      booking_date: new Date(),
      adult_quantity: adult_quantity || 0,
      child_quantity: child_quantity || 0,
      toddler_quantity: toddler_quantity || 0,
      infant_quantity: infant_quantity || 0,
      total_price: total,
      discount_amount: discount,
      final_price: finalPrice,
      voucher_id: voucherId,
      payment_id: payment.id,
      note: note,
      status: "Pending",
    };

    const booking = await booking_tour.create(bookingData, { transaction });

    // Create customer records
    const customerRecords = customersWithPrice.map((c) => ({
      id: crypto.randomUUID(),
      booking_id: booking.id,
      full_name: c.full_name,
      birthday: c.birthday,
      age: c.age,
      gender: c.gender,
      price_applied: c.price_applied,
      tour_price_id: c.tour_price_id,
    }));

    await tour_booking_customers.bulkCreate(customerRecords, { transaction });

    // Decrement available seats
    await departure.decrement("available_seats", {
      by: seatsNeeded,
      transaction,
    });

    // Update voucher used count
    if (voucherId) {
      await vouchers.increment("used_count", {
        where: { id: voucherId },
        transaction,
      });
    }

    await transaction.commit();

    // Load full booking details with all relations for email
    const fullBooking = await this.getBookingById(booking.id);
    const user = await users.findByPk(user_id);

    emailService
      .sendBookingConfirmation(fullBooking, user, tourData)
      .catch((err) => console.error("Email error:", err));

    return { booking, payment, paymentInfo };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

/**
 * Get booking by ID with all relations
 */
exports.getBookingById = async (id) => {
  return await booking_tour.findByPk(id, {
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone", "address", "country"],
      },
      {
        model: tour,
        as: "tour",
        include: [{ model: tour_images, as: "tour_images" }],
      },
      { model: tour_departures, as: "departure" },
      { model: vouchers, as: "voucher" },
      { model: payments, as: "payment" },
      { model: tour_booking_customers, as: "tour_booking_customers" },
    ],
  });
};

/**
 * Get all bookings (Admin)
 */
exports.getAllBookings = async () => {
  return await booking_tour.findAll({
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone", "address", "country"],
      },
      { model: tour, as: "tour", attributes: ["id", "name"] },
      {
        model: tour_departures,
        as: "departure",
        attributes: ["id", "departure_date"],
      },
      {
        model: payments,
        as: "payment",
        attributes: ["id", "status", "method"],
      },
      {
        model: vouchers,
        as: "voucher",
        attributes: ["id", "code", "discount_type", "discount_value"],
      },
      { model: tour_booking_customers, as: "tour_booking_customers" },
    ],
    order: [["booking_date", "DESC"]],
  });
};

/**
 * Get user's bookings
 */
exports.getMyBookings = async (userId) => {
  return await booking_tour.findAll({
    where: { user_id: userId },
    include: [
      {
        model: tour,
        as: "tour",
        include: [{ model: tour_images, as: "tour_images" }],
      },
      { model: tour_departures, as: "departure" },
      { model: payments, as: "payment" },
    ],
    order: [["booking_date", "DESC"]],
  });
};

/**
 * Update customer info
 */
exports.updateCustomerInfo = async (customerId, data) => {
  const customer = await tour_booking_customers.findByPk(customerId);
  if (!customer) return null;

  // Only allow updating name and gender
  const updateData = {};
  if (data.full_name) updateData.full_name = data.full_name;
  if (data.gender) updateData.gender = data.gender;

  return await customer.update(updateData);
};

/**
 * Cancel booking with refund calculation
 */
exports.cancelBooking = async (id, userId) => {
  const booking = await this.getBookingById(id);
  if (!booking) throw new Error("Không tìm thấy đơn hàng");

  // Check ownership
  if (booking.user_id !== userId)
    throw new Error("Không có quyền hủy đơn hàng này");

  // Check if already cancelled
  if (booking.status === "Cancelled") throw new Error("Đơn hàng đã được hủy");

  // Calculate days until departure
  const departureDate = new Date(booking.departure.departure_date);
  const now = new Date();
  const daysUntil = Math.ceil((departureDate - now) / (1000 * 60 * 60 * 24));

  // Apply cancellation policy
  let refundPercent;
  if (daysUntil >= 7) {
    refundPercent = 100;
  } else if (daysUntil >= 3) {
    refundPercent = 50;
  } else {
    throw new Error("Không thể hủy đơn hàng trong vòng 3 ngày trước khởi hành");
  }

  const refundAmount = (Number(booking.final_price) * refundPercent) / 100;

  const transaction = await sequelize.transaction();

  try {
    // Update booking status
    await booking.update({ status: "Cancelled" }, { transaction });

    // Restore available seats
    const customersToRestore = await tour_booking_customers.count({
      where: {
        booking_id: booking.id,
        age: { [Op.gte]: 2 },
      },
      transaction,
    });

    await tour_departures.increment("available_seats", {
      by: customersToRestore,
      where: { id: booking.departure_id },
      transaction,
    });

    // Create refund payment
    await payments.create(
      {
        id: crypto.randomUUID(),
        user_id: userId,
        amount: -refundAmount, // Negative for refund
        method: "Refund",
        status: "Pending",
        transaction_code: `REFUND_${booking.id}`,
      },
      { transaction }
    );

    await transaction.commit();

    // Send cancellation email
    const user = await users.findByPk(userId);
    emailService
      .sendCancellationConfirmation(booking, user, booking.tour, refundAmount)
      .catch((err) => console.error("Email error:", err));

    return { booking, refundAmount, refundPercent };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

/**
 * Update booking status (Admin)
 */
exports.updateBookingStatus = async (id, status, reason = null) => {
  const transaction = await sequelize.transaction();

  try {
    const booking = await this.getBookingById(id);
    if (!booking) throw new Error("Không tìm thấy đơn hàng");

    // If changing to Cancelled, restore seats if tour hasn't started
    if (status === "Cancelled" && booking.status !== "Cancelled") {
      const departureDate = new Date(booking.departure.departure_date);
      const now = new Date();

      if (now < departureDate) {
        // Restore available seats
        const customersToRestore = await tour_booking_customers.count({
          where: {
            booking_id: booking.id,
            age: { [Op.gte]: 2 }, // Only count customers 2+ years old
          },
          transaction,
        });

        if (customersToRestore > 0) {
          await tour_departures.increment("available_seats", {
            by: customersToRestore,
            where: { id: booking.departure_id },
            transaction,
          });
        }
      }
    }

    await booking.update({ status }, { transaction });

    await transaction.commit();

    // Send email based on status
    const user = await users.findByPk(booking.user_id);
    if (status === "Confirmed") {
      emailService
        .sendBookingApproval(booking, user, booking.tour)
        .catch((err) => console.error("Email error:", err));
    } else if (status === "Rejected") {
      emailService
        .sendBookingRejection(booking, user, booking.tour, reason)
        .catch((err) => console.error("Email error:", err));
    }

    return booking;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

/**
 * Export booking to Excel
 */
exports.exportBooking = async (id) => {
  const booking = await this.getBookingById(id);
  if (!booking) throw new Error("Không tìm thấy đơn hàng");

  return await exportBookingToExcel(booking);
};

/**
 * Delete booking (Admin only)
 */
exports.deleteBooking = async (id) => {
  const transaction = await sequelize.transaction();

  try {
    const booking = await booking_tour.findByPk(id, {
      include: [
        {
          model: tour_departures,
          as: "departure",
        },
      ],
    });

    if (!booking) throw new Error("Không tìm thấy đơn hàng");

    // Check if tour hasn't started yet
    const departureDate = new Date(booking.departure.departure_date);
    const now = new Date();

    if (
      now < departureDate &&
      ["Pending", "Confirmed"].includes(booking.status)
    ) {
      // Restore available seats if tour hasn't started
      const customersToRestore = await tour_booking_customers.count({
        where: {
          booking_id: booking.id,
          age: { [Op.gte]: 2 }, // Only count customers 2+ years old
        },
        transaction,
      });

      if (customersToRestore > 0) {
        await tour_departures.increment("available_seats", {
          by: customersToRestore,
          where: { id: booking.departure_id },
          transaction,
        });
      }
    }

    // Delete all associated customers first (due to foreign key constraint)
    await tour_booking_customers.destroy({
      where: { booking_id: id },
      transaction,
    });

    // Delete the booking
    await booking.destroy({ transaction });

    await transaction.commit();
    return true;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};
