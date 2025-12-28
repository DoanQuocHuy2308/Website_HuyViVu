const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { service_bookings, service_booking_detail, services, users, service_type, payment } = initModels(sequelize);
const crypto = require("crypto");

/**
 * Create new service booking with details
 */
const emailService = require("../utils/emailService");
const { vouchers } = initModels(sequelize);

/**
 * Create new service booking with details
 */
exports.createBooking = async (data, details) => {
    const transaction = await sequelize.transaction();
    try {
        let calculatedTotal = 0;
        if (details && details.length > 0) {
            calculatedTotal = details.reduce((sum, item) => sum + Number(item.total_price), 0);
        } else {
            calculatedTotal = Number(data.total_price) || 0;
        }
        
        data.total_price = calculatedTotal;
        data.final_price = calculatedTotal; 
        data.discount_amount = 0;

        if (data.voucher_id) {
            const voucher = await vouchers.findByPk(data.voucher_id);
            if (voucher) {
                const now = new Date();
                if (now < new Date(voucher.start_date) || now > new Date(voucher.end_date)) {
                    data.voucher_id = null; 
                } else if (voucher.usage_limit > 0 && voucher.usage_count >= voucher.usage_limit) {
                    data.voucher_id = null;
                } else {
                    let discount = 0;
                    if (voucher.discount_type === 'percent') {
                        discount = (calculatedTotal * voucher.discount_value) / 100;
                        if (voucher.max_discount_amount && discount > voucher.max_discount_amount) {
                            discount = voucher.max_discount_amount;
                        }
                    } else if (voucher.discount_type === 'fixed') {
                        discount = voucher.discount_value;
                    }

                    if (discount > calculatedTotal) discount = calculatedTotal;

                    data.discount_amount = discount;
                    data.final_price = calculatedTotal - discount;
                    await voucher.increment('usage_count', { transaction });
                }
            } else {
                data.voucher_id = null;
            }
        }

        const bookingId = crypto.randomUUID();
        const newBooking = await service_bookings.create({
            ...data,
            id: bookingId
        }, { transaction });

        if (details && details.length > 0) {
            const detailRecords = details.map(item => ({
                id: crypto.randomUUID(),
                service_booking_id: bookingId,
                service_item_id: item.service_item_id,
                description: item.description,
                quantity: item.quantity,
                unit_price: item.unit_price,
                total_price: item.total_price,
                status: 'Pending'
            }));

            await service_booking_detail.bulkCreate(detailRecords, { transaction });
        }

        await transaction.commit();

        const fullBooking = await this.getBookingById(bookingId);
        emailService.sendServiceBookingConfirmation(fullBooking, fullBooking.user).catch(console.error);

        return fullBooking;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

/**
 * Get all bookings (Admin)
 */
exports.getAllBookings = async () => {
    return await service_bookings.findAll({
        include: [
            { model: users, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
            { model: service_type, as: 'service_type' },
            { model: service_booking_detail, as: 'service_booking_details' }
        ],
        order: [['booking_date', 'DESC']]
    });
};

/**
 * Get booking by ID
 */
exports.getBookingById = async (id) => {
    return await service_bookings.findByPk(id, {
        include: [
            { model: users, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
            { model: service_type, as: 'service_type' },
            { model: service_booking_detail, as: 'service_booking_details' }
        ]
    });
};

/**
 * Get my bookings (User)
 */
exports.getMyBookings = async (userId) => {
    return await service_bookings.findAll({
        where: { user_id: userId },
        include: [
            { model: service_type, as: 'service_type' },
            { model: service_booking_detail, as: 'service_booking_details' }
        ],
        order: [['booking_date', 'DESC']]
    });
};

/**
 * Update booking status
 */
exports.updateBookingStatus = async (id, status) => {
    const booking = await service_bookings.findByPk(id);
    if (!booking) return null;

    const updated = await booking.update({ status });
    
    if (status === 'Confirmed') {
        const fullBooking = await this.getBookingById(id);
        emailService.sendServiceBookingApproval(fullBooking, fullBooking.user).catch(console.error);
    }

    return updated;
};

/**
 * Delete booking (Admin)
 */
exports.deleteBooking = async (id) => {
    const transaction = await sequelize.transaction();
    try {
        await service_booking_detail.destroy({
            where: { service_booking_id: id },
            transaction
        });

        const deleted = await service_bookings.destroy({
            where: { id: id },
            transaction
        });

        if (!deleted) {
            await transaction.rollback();
            return false;
        }

        await transaction.commit();
        return true;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};
