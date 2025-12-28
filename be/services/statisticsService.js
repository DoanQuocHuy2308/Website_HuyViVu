const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { Op } = require("sequelize");
const {
  booking_tour,
  service_bookings,
  users,
  tour,
  services,
  vouchers,
  payments,
  tour_reviews,
} = initModels(sequelize);

/**
 * Get overview statistics
 */
exports.getOverview = async () => {
  const totalUsers = await users.count();
  const totalTours = await tour.count();
  const totalServices = await services.count();
  const totalBookings = await booking_tour.count();
  const totalServiceBookings = await service_bookings.count();

  const totalRevenue = (await booking_tour.sum("final_price")) || 0;
  const totalServiceRevenue = (await service_bookings.sum("final_price")) || 0;

  const activeUsers = await users.count({ where: { status: "Active" } });
  const pendingBookings = await booking_tour.count({
    where: { status: "Pending" },
  });

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
    },
    tours: {
      total: totalTours,
    },
    services: {
      total: totalServices,
    },
    bookings: {
      totalTourBookings: totalBookings,
      totalServiceBookings: totalServiceBookings,
      pendingBookings: pendingBookings,
    },
    revenue: {
      totalTourRevenue: parseFloat(totalRevenue),
      totalServiceRevenue: parseFloat(totalServiceRevenue),
      totalRevenue: parseFloat(totalRevenue) + parseFloat(totalServiceRevenue),
    },
  };
};

/**
 * Get revenue statistics by date range
 */
exports.getRevenueStats = async (startDate, endDate) => {
  const whereClause = {};
  if (startDate && endDate) {
    whereClause.booking_date = {
      [Op.between]: [new Date(startDate), new Date(endDate)],
    };
  }

  const tourBookings = await booking_tour.findAll({
    where: whereClause,
    attributes: [
      [sequelize.fn("DATE", sequelize.col("booking_date")), "date"],
      [sequelize.fn("SUM", sequelize.col("final_price")), "revenue"],
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: [sequelize.fn("DATE", sequelize.col("booking_date"))],
    order: [[sequelize.fn("DATE", sequelize.col("booking_date")), "ASC"]],
    raw: true,
  });

  const serviceBookings = await service_bookings.findAll({
    where: whereClause,
    attributes: [
      [sequelize.fn("DATE", sequelize.col("booking_date")), "date"],
      [sequelize.fn("SUM", sequelize.col("final_price")), "revenue"],
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: [sequelize.fn("DATE", sequelize.col("booking_date"))],
    order: [[sequelize.fn("DATE", sequelize.col("booking_date")), "ASC"]],
    raw: true,
  });

  return {
    tourRevenue: tourBookings.map((item) => ({
      date: item.date,
      revenue: parseFloat(item.revenue || 0),
      count: parseInt(item.count),
    })),
    serviceRevenue: serviceBookings.map((item) => ({
      date: item.date,
      revenue: parseFloat(item.revenue || 0),
      count: parseInt(item.count),
    })),
  };
};

/**
 * Get booking statistics by status
 */
exports.getBookingStats = async () => {
  const tourBookingsByStatus = await booking_tour.findAll({
    attributes: [
      "status",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: ["status"],
    raw: true,
  });

  const serviceBookingsByStatus = await service_bookings.findAll({
    attributes: [
      "status",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: ["status"],
    raw: true,
  });

  return {
    tourBookings: tourBookingsByStatus.map((item) => ({
      status: item.status,
      count: parseInt(item.count),
    })),
    serviceBookings: serviceBookingsByStatus.map((item) => ({
      status: item.status,
      count: parseInt(item.count),
    })),
  };
};

/**
 * Get top tours by bookings
 */
exports.getTopTours = async (limit = 10) => {
  try {
    const { destinations, tour_type } = initModels(sequelize);

    // First, get the basic stats
    const topTours = await booking_tour.findAll({
      attributes: [
        "tour_id",
        [
          sequelize.fn("COUNT", sequelize.col("booking_tour.id")),
          "booking_count",
        ],
        [sequelize.fn("SUM", sequelize.col("final_price")), "total_revenue"],
      ],
      include: [
        {
          model: tour,
          as: "tour",
          attributes: ["id", "name"],
        },
      ],
      group: ["tour_id", "tour.id", "tour.name"],
      order: [
        [sequelize.fn("COUNT", sequelize.col("booking_tour.id")), "DESC"],
      ],
      limit: limit,
      raw: false,
    });

    // If no bookings, return empty array
    if (!topTours || topTours.length === 0) {
      return [];
    }

    // Then fetch detailed tour information for each top tour
    const toursWithDetails = await Promise.all(
      topTours.map(async (item) => {
        try {
          const tourDetails = await tour.findOne({
            where: { id: item.tour_id },
            attributes: [
              "id",
              "name",
              "description",
              "duration_days",
              "duration_nights",
              "highlights",
              "status",
            ],
            include: [
              {
                model: destinations,
                as: "destination_destination_id_start_Todestinations",
                attributes: ["id", "name"],
                required: false,
              },
              {
                model: destinations,
                as: "destination_destination_id_end_Todestinations",
                attributes: ["id", "name"],
                required: false,
              },
              {
                model: tour_type,
                as: "tour_type",
                attributes: ["id", "name"],
                required: false,
              },
            ],
          });

          return {
            tourId: item.tour_id,
            tourName: item.tour?.name || "Unknown Tour",
            bookingCount: parseInt(item.dataValues.booking_count || 0),
            totalRevenue: parseFloat(item.dataValues.total_revenue || 0),
            tourDetails: tourDetails
              ? {
                  id: tourDetails.id,
                  name: tourDetails.name,
                  description: tourDetails.description || "",
                  durationDays: tourDetails.duration_days || 0,
                  durationNights: tourDetails.duration_nights || 0,
                  highlights: tourDetails.highlights || "",
                  status: tourDetails.status || 0,
                  startDestination:
                    tourDetails.destination_destination_id_start_Todestinations
                      ?.name || "N/A",
                  endDestination:
                    tourDetails.destination_destination_id_end_Todestinations
                      ?.name || "N/A",
                  tourType: tourDetails.tour_type?.name || "N/A",
                }
              : null,
          };
        } catch (detailError) {
          console.error("Error fetching tour details:", detailError);
          // Return basic info if detail fetch fails
          return {
            tourId: item.tour_id,
            tourName: item.tour?.name || "Unknown Tour",
            bookingCount: parseInt(item.dataValues.booking_count || 0),
            totalRevenue: parseFloat(item.dataValues.total_revenue || 0),
            tourDetails: null,
          };
        }
      })
    );

    return toursWithDetails;
  } catch (error) {
    console.error("Error in getTopTours:", error);
    throw error;
  }
};

/**
 * Get user registration statistics
 */
exports.getUserStats = async (startDate, endDate) => {
  const whereClause = {};

  const usersByRole = await users.findAll({
    attributes: ["role", [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
    group: ["role"],
    raw: true,
  });

  const usersByStatus = await users.findAll({
    attributes: [
      "status",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: ["status"],
    raw: true,
  });

  return {
    byRole: usersByRole.map((item) => ({
      role: item.role,
      count: parseInt(item.count),
    })),
    byStatus: usersByStatus.map((item) => ({
      status: item.status,
      count: parseInt(item.count),
    })),
  };
};

/**
 * Get voucher usage statistics
 */
exports.getVoucherStats = async () => {
  const totalVouchers = await vouchers.count();
  const activeVouchers = await vouchers.count({
    where: {
      start_date: { [Op.lte]: new Date() },
      end_date: { [Op.gte]: new Date() },
    },
  });

  const voucherUsage = await vouchers.findAll({
    attributes: [
      "id",
      "code",
      "discount_type",
      "discount_value",
      "usage_count",
      "usage_limit",
    ],
    order: [["usage_count", "DESC"]],
    limit: 10,
  });

  return {
    total: totalVouchers,
    active: activeVouchers,
    topUsed: voucherUsage,
  };
};

/**
 * Get monthly revenue comparison
 */
exports.getMonthlyRevenue = async (year) => {
  const currentYear = year || new Date().getFullYear();

  const tourMonthlyRevenue = await booking_tour.findAll({
    attributes: [
      [sequelize.fn("MONTH", sequelize.col("booking_date")), "month"],
      [sequelize.fn("SUM", sequelize.col("final_price")), "revenue"],
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    where: sequelize.where(
      sequelize.fn("YEAR", sequelize.col("booking_date")),
      currentYear
    ),
    group: [sequelize.fn("MONTH", sequelize.col("booking_date"))],
    order: [[sequelize.fn("MONTH", sequelize.col("booking_date")), "ASC"]],
    raw: true,
  });

  const serviceMonthlyRevenue = await service_bookings.findAll({
    attributes: [
      [sequelize.fn("MONTH", sequelize.col("booking_date")), "month"],
      [sequelize.fn("SUM", sequelize.col("final_price")), "revenue"],
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    where: sequelize.where(
      sequelize.fn("YEAR", sequelize.col("booking_date")),
      currentYear
    ),
    group: [sequelize.fn("MONTH", sequelize.col("booking_date"))],
    order: [[sequelize.fn("MONTH", sequelize.col("booking_date")), "ASC"]],
    raw: true,
  });

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return months.map((month) => {
    const tourData = tourMonthlyRevenue.find(
      (item) => parseInt(item.month) === month
    );
    const serviceData = serviceMonthlyRevenue.find(
      (item) => parseInt(item.month) === month
    );

    return {
      month,
      tourRevenue: parseFloat(tourData?.revenue || 0),
      tourBookings: parseInt(tourData?.count || 0),
      serviceRevenue: parseFloat(serviceData?.revenue || 0),
      serviceBookings: parseInt(serviceData?.count || 0),
      totalRevenue:
        parseFloat(tourData?.revenue || 0) +
        parseFloat(serviceData?.revenue || 0),
    };
  });
};

/**
 * Get payment method statistics
 */
exports.getPaymentStats = async () => {
  const paymentMethods = await payments.findAll({
    attributes: [
      "method",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      [sequelize.fn("SUM", sequelize.col("amount")), "total_amount"],
    ],
    group: ["method"],
    raw: true,
  });

  const paymentStatus = await payments.findAll({
    attributes: [
      "status",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: ["status"],
    raw: true,
  });

  return {
    byMethod: paymentMethods.map((item) => ({
      method: item.method,
      count: parseInt(item.count),
      totalAmount: parseFloat(item.total_amount || 0),
    })),
    byStatus: paymentStatus.map((item) => ({
      status: item.status,
      count: parseInt(item.count),
    })),
  };
};

/**
 * Get tour review statistics
 */
exports.getReviewStats = async () => {
  const avgRating = await tour_reviews.findOne({
    attributes: [[sequelize.fn("AVG", sequelize.col("rating")), "avg_rating"]],
    raw: true,
  });

  const ratingDistribution = await tour_reviews.findAll({
    attributes: [
      "rating",
      [sequelize.fn("COUNT", sequelize.col("id")), "count"],
    ],
    group: ["rating"],
    order: [["rating", "DESC"]],
    raw: true,
  });

  const totalReviews = await tour_reviews.count();

  return {
    averageRating: parseFloat(avgRating?.avg_rating || 0).toFixed(2),
    totalReviews,
    distribution: ratingDistribution.map((item) => ({
      rating: item.rating,
      count: parseInt(item.count),
    })),
  };
};

/**
 * Get top customers by bookings and spending
 */
exports.getTopCustomers = async (limit = 20) => {
  const tourBookingsByCustomer = await booking_tour.findAll({
    attributes: [
      "user_id",
      [
        sequelize.fn("COUNT", sequelize.col("booking_tour.id")),
        "tour_booking_count",
      ],
      [sequelize.fn("SUM", sequelize.col("final_price")), "tour_total_spent"],
    ],
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone"],
      },
    ],
    group: ["user_id", "user.id", "user.name", "user.email", "user.phone"],
    raw: false,
  });

  // Get service bookings by customer
  const serviceBookingsByCustomer = await service_bookings.findAll({
    attributes: [
      "user_id",
      [
        sequelize.fn("COUNT", sequelize.col("service_bookings.id")),
        "service_booking_count",
      ],
      [
        sequelize.fn("SUM", sequelize.col("final_price")),
        "service_total_spent",
      ],
    ],
    include: [
      {
        model: users,
        as: "user",
        attributes: ["id", "name", "email", "phone"],
      },
    ],
    group: ["user_id", "user.id", "user.name", "user.email", "user.phone"],
    raw: false,
  });

  // Combine data
  const customerMap = new Map();

  tourBookingsByCustomer.forEach((item) => {
    const userId = item.user_id;
    customerMap.set(userId, {
      userId: userId,
      userName: item.user?.name,
      userEmail: item.user?.email,
      userPhone: item.user?.phone,
      tourBookings: parseInt(item.dataValues.tour_booking_count || 0),
      tourSpent: parseFloat(item.dataValues.tour_total_spent || 0),
      serviceBookings: 0,
      serviceSpent: 0,
      totalBookings: parseInt(item.dataValues.tour_booking_count || 0),
      totalSpent: parseFloat(item.dataValues.tour_total_spent || 0),
    });
  });

  serviceBookingsByCustomer.forEach((item) => {
    const userId = item.user_id;
    if (customerMap.has(userId)) {
      const existing = customerMap.get(userId);
      existing.serviceBookings = parseInt(
        item.dataValues.service_booking_count || 0
      );
      existing.serviceSpent = parseFloat(
        item.dataValues.service_total_spent || 0
      );
      existing.totalBookings += existing.serviceBookings;
      existing.totalSpent += existing.serviceSpent;
    } else {
      customerMap.set(userId, {
        userId: userId,
        userName: item.user?.name,
        userEmail: item.user?.email,
        userPhone: item.user?.phone,
        tourBookings: 0,
        tourSpent: 0,
        serviceBookings: parseInt(item.dataValues.service_booking_count || 0),
        serviceSpent: parseFloat(item.dataValues.service_total_spent || 0),
        totalBookings: parseInt(item.dataValues.service_booking_count || 0),
        totalSpent: parseFloat(item.dataValues.service_total_spent || 0),
      });
    }
  });

  // Convert to array and sort by total spent
  let topCustomers = Array.from(customerMap.values())
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, limit);

  // Get detailed booking history for each top customer
  const customersWithBookings = await Promise.all(
    topCustomers.map(async (customer) => {
      // Get tour bookings
      const tourBookingsDetail = await booking_tour.findAll({
        where: { user_id: customer.userId },
        attributes: ["id", "booking_date", "final_price", "status"],
        include: [
          {
            model: tour,
            as: "tour",
            attributes: ["id", "name"],
          },
        ],
        order: [["booking_date", "DESC"]],
        limit: 10,
        raw: false,
      });

      // Get service bookings
      const serviceBookingsDetail = await service_bookings.findAll({
        where: { user_id: customer.userId },
        attributes: ["id", "booking_date", "final_price", "status"],
        include: [
          {
            model: services,
            as: "service",
            attributes: ["id", "name"],
          },
        ],
        order: [["booking_date", "DESC"]],
        limit: 10,
        raw: false,
      });

      return {
        ...customer,
        bookingHistory: {
          tours: tourBookingsDetail.map((b) => ({
            id: b.id,
            bookingDate: b.booking_date,
            finalPrice: parseFloat(b.final_price),
            status: b.status,
            tourName: b.tour?.name,
            tourId: b.tour?.id,
          })),
          services: serviceBookingsDetail.map((b) => ({
            id: b.id,
            bookingDate: b.booking_date,
            finalPrice: parseFloat(b.final_price),
            status: b.status,
            serviceName: b.service?.name,
            serviceId: b.service?.id,
          })),
        },
      };
    })
  );

  return customersWithBookings;
};
