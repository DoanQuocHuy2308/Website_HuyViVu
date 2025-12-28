var DataTypes = require("sequelize").DataTypes;
var _banners = require("./banners");
var _booking_tour = require("./booking_tour");
var _combo = require("./combo");
var _combo_booking_items = require("./combo_booking_items");
var _combo_bookings = require("./combo_bookings");
var _combo_items = require("./combo_items");
var _contacts = require("./contacts");
var _destinations = require("./destinations");
var _favorite_tours = require("./favorite_tours");
var _guides = require("./guides");
var _payments = require("./payments");
var _regions = require("./regions");
var _rooms_hotel = require("./rooms_hotel");
var _service_booking_detail = require("./service_booking_detail");
var _service_bookings = require("./service_bookings");
var _service_hotel = require("./service_hotel");
var _service_images = require("./service_images");
var _service_item_images = require("./service_item_images");
var _service_transport = require("./service_transport");
var _service_type = require("./service_type");
var _services = require("./services");
var _suppliers = require("./suppliers");
var _tour = require("./tour");
var _tour_booking_customers = require("./tour_booking_customers");
var _tour_departures = require("./tour_departures");
var _tour_guides = require("./tour_guides");
var _tour_images = require("./tour_images");
var _tour_notes = require("./tour_notes");
var _tour_prices = require("./tour_prices");
var _tour_reviews = require("./tour_reviews");
var _tour_schedules = require("./tour_schedules");
var _tour_type = require("./tour_type");
var _user_points = require("./user_points");
var _user_vouchers = require("./user_vouchers");
var _users = require("./users");
var _vouchers = require("./vouchers");

function initModels(sequelize) {
  var banners = _banners(sequelize, DataTypes);
  var booking_tour = _booking_tour(sequelize, DataTypes);
  var combo = _combo(sequelize, DataTypes);
  var combo_booking_items = _combo_booking_items(sequelize, DataTypes);
  var combo_bookings = _combo_bookings(sequelize, DataTypes);
  var combo_items = _combo_items(sequelize, DataTypes);
  var contacts = _contacts(sequelize, DataTypes);
  var destinations = _destinations(sequelize, DataTypes);
  var favorite_tours = _favorite_tours(sequelize, DataTypes);
  var guides = _guides(sequelize, DataTypes);
  var payments = _payments(sequelize, DataTypes);
  var regions = _regions(sequelize, DataTypes);
  var rooms_hotel = _rooms_hotel(sequelize, DataTypes);
  var service_booking_detail = _service_booking_detail(sequelize, DataTypes);
  var service_bookings = _service_bookings(sequelize, DataTypes);
  var service_hotel = _service_hotel(sequelize, DataTypes);
  var service_images = _service_images(sequelize, DataTypes);
  var service_item_images = _service_item_images(sequelize, DataTypes);
  var service_transport = _service_transport(sequelize, DataTypes);
  var service_type = _service_type(sequelize, DataTypes);
  var services = _services(sequelize, DataTypes);
  var suppliers = _suppliers(sequelize, DataTypes);
  var tour = _tour(sequelize, DataTypes);
  var tour_booking_customers = _tour_booking_customers(sequelize, DataTypes);
  var tour_departures = _tour_departures(sequelize, DataTypes);
  var tour_guides = _tour_guides(sequelize, DataTypes);
  var tour_images = _tour_images(sequelize, DataTypes);
  var tour_notes = _tour_notes(sequelize, DataTypes);
  var tour_prices = _tour_prices(sequelize, DataTypes);
  var tour_reviews = _tour_reviews(sequelize, DataTypes);
  var tour_schedules = _tour_schedules(sequelize, DataTypes);
  var tour_type = _tour_type(sequelize, DataTypes);
  var user_points = _user_points(sequelize, DataTypes);
  var user_vouchers = _user_vouchers(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);
  var vouchers = _vouchers(sequelize, DataTypes);

  tour_booking_customers.belongsTo(booking_tour, {
    as: "booking",
    foreignKey: "booking_id",
  });
  booking_tour.hasMany(tour_booking_customers, {
    as: "tour_booking_customers",
    foreignKey: "booking_id",
  });
  combo_bookings.belongsTo(combo, { as: "combo", foreignKey: "combo_id" });
  combo.hasMany(combo_bookings, {
    as: "combo_bookings",
    foreignKey: "combo_id",
  });
  combo_items.belongsTo(combo, { as: "combo", foreignKey: "combo_id" });
  combo.hasMany(combo_items, { as: "combo_items", foreignKey: "combo_id" });
  combo_booking_items.belongsTo(combo_bookings, {
    as: "combo_booking",
    foreignKey: "combo_booking_id",
  });
  combo_bookings.hasMany(combo_booking_items, {
    as: "combo_booking_items",
    foreignKey: "combo_booking_id",
  });
  tour.belongsTo(destinations, {
    as: "destination_id_end_destination",
    foreignKey: "destination_id_end",
  });
  destinations.hasMany(tour, { as: "tours", foreignKey: "destination_id_end" });
  tour.belongsTo(destinations, {
    as: "destination_id_start_destination",
    foreignKey: "destination_id_start",
  });
  destinations.hasMany(tour, {
    as: "destination_id_start_tours",
    foreignKey: "destination_id_start",
  });
  tour_guides.belongsTo(guides, { as: "guide", foreignKey: "guide_id" });
  guides.hasMany(tour_guides, { as: "tour_guides", foreignKey: "guide_id" });
  booking_tour.belongsTo(payments, { as: "payment", foreignKey: "payment_id" });
  payments.hasMany(booking_tour, {
    as: "booking_tours",
    foreignKey: "payment_id",
  });
  combo_bookings.belongsTo(payments, {
    as: "payment",
    foreignKey: "payment_id",
  });
  payments.hasMany(combo_bookings, {
    as: "combo_bookings",
    foreignKey: "payment_id",
  });
  service_bookings.belongsTo(payments, {
    as: "payment",
    foreignKey: "payment_id",
  });
  payments.hasMany(service_bookings, {
    as: "service_bookings",
    foreignKey: "payment_id",
  });
  destinations.belongsTo(regions, { as: "region", foreignKey: "region_id" });
  regions.hasMany(destinations, {
    as: "destinations",
    foreignKey: "region_id",
  });
  service_booking_detail.belongsTo(service_bookings, {
    as: "service_booking",
    foreignKey: "service_booking_id",
  });
  service_bookings.hasMany(service_booking_detail, {
    as: "service_booking_details",
    foreignKey: "service_booking_id",
  });
  rooms_hotel.belongsTo(service_hotel, {
    as: "service_hotel",
    foreignKey: "service_hotel_id",
  });
  service_hotel.hasMany(rooms_hotel, {
    as: "rooms_hotels",
    foreignKey: "service_hotel_id",
  });
  service_bookings.belongsTo(service_type, {
    as: "service_type",
    foreignKey: "service_type_id",
  });
  service_type.hasMany(service_bookings, {
    as: "service_bookings",
    foreignKey: "service_type_id",
  });
  services.belongsTo(service_type, {
    as: "service_type",
    foreignKey: "service_type_id",
  });
  service_type.hasMany(services, {
    as: "services",
    foreignKey: "service_type_id",
  });
  service_bookings.belongsTo(services, {
    as: "service",
    foreignKey: "serviceid",
  });
  services.hasMany(service_bookings, {
    as: "service_bookings",
    foreignKey: "serviceid",
  });
  service_hotel.belongsTo(services, {
    as: "service",
    foreignKey: "service_id",
  });
  services.hasMany(service_hotel, {
    as: "service_hotels",
    foreignKey: "service_id",
  });
  service_images.belongsTo(services, {
    as: "service",
    foreignKey: "service_id",
  });
  services.hasMany(service_images, {
    as: "service_images",
    foreignKey: "service_id",
  });
  service_item_images.belongsTo(services, {
    as: "service",
    foreignKey: "service_id",
  });
  services.hasMany(service_item_images, {
    as: "service_item_images",
    foreignKey: "service_id",
  });
  service_transport.belongsTo(services, {
    as: "service",
    foreignKey: "service_id",
  });
  services.hasMany(service_transport, {
    as: "service_transports",
    foreignKey: "service_id",
  });
  service_transport.belongsTo(suppliers, {
    as: "supplier",
    foreignKey: "supplier_id",
  });
  suppliers.hasMany(service_transport, {
    as: "service_transports",
    foreignKey: "supplier_id",
  });
  services.belongsTo(suppliers, { as: "supplier", foreignKey: "supplier_id" });
  suppliers.hasMany(services, { as: "services", foreignKey: "supplier_id" });
  booking_tour.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(booking_tour, { as: "booking_tours", foreignKey: "tour_id" });
  tour_departures.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_departures, {
    as: "tour_departures",
    foreignKey: "tour_id",
  });
  tour_guides.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_guides, { as: "tour_guides", foreignKey: "tour_id" });
  tour_images.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_images, { as: "tour_images", foreignKey: "tour_id" });
  tour_notes.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_notes, { as: "tour_notes", foreignKey: "tour_id" });
  tour_reviews.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_reviews, { as: "tour_reviews", foreignKey: "tour_id" });
  tour_schedules.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(tour_schedules, { as: "tour_schedules", foreignKey: "tour_id" });
  booking_tour.belongsTo(tour_departures, {
    as: "departure",
    foreignKey: "departure_id",
  });
  tour_departures.hasMany(booking_tour, {
    as: "booking_tours",
    foreignKey: "departure_id",
  });
  tour_prices.belongsTo(tour_departures, {
    as: "departure",
    foreignKey: "departure_id",
  });
  tour_departures.hasMany(tour_prices, {
    as: "tour_prices",
    foreignKey: "departure_id",
  });
  tour_booking_customers.belongsTo(tour_prices, {
    as: "tour_price",
    foreignKey: "tour_price_id",
  });
  tour_prices.hasMany(tour_booking_customers, {
    as: "tour_booking_customers",
    foreignKey: "tour_price_id",
  });
  tour.belongsTo(tour_type, { as: "type", foreignKey: "type_id" });
  tour_type.hasMany(tour, { as: "tours", foreignKey: "type_id" });
  booking_tour.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(booking_tour, { as: "booking_tours", foreignKey: "user_id" });
  combo_bookings.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(combo_bookings, {
    as: "combo_bookings",
    foreignKey: "user_id",
  });
  guides.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(guides, { as: "guides", foreignKey: "user_id" });
  payments.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(payments, { as: "payments", foreignKey: "user_id" });
  service_bookings.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(service_bookings, {
    as: "service_bookings",
    foreignKey: "user_id",
  });
  tour_reviews.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(tour_reviews, { as: "tour_reviews", foreignKey: "user_id" });
  user_points.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(user_points, { as: "user_points", foreignKey: "user_id" });
  user_vouchers.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(user_vouchers, { as: "user_vouchers", foreignKey: "user_id" });
  booking_tour.belongsTo(vouchers, { as: "voucher", foreignKey: "voucher_id" });
  vouchers.hasMany(booking_tour, {
    as: "booking_tours",
    foreignKey: "voucher_id",
  });
  combo_bookings.belongsTo(vouchers, {
    as: "voucher",
    foreignKey: "voucher_id",
  });
  vouchers.hasMany(combo_bookings, {
    as: "combo_bookings",
    foreignKey: "voucher_id",
  });
  service_bookings.belongsTo(vouchers, {
    as: "voucher",
    foreignKey: "voucher_id",
  });
  vouchers.hasMany(service_bookings, {
    as: "service_bookings",
    foreignKey: "voucher_id",
  });
  user_vouchers.belongsTo(vouchers, {
    as: "voucher",
    foreignKey: "voucher_id",
  });
  vouchers.hasMany(user_vouchers, {
    as: "user_vouchers",
    foreignKey: "voucher_id",
  });
  favorite_tours.belongsTo(tour, { as: "tour", foreignKey: "tour_id" });
  tour.hasMany(favorite_tours, { as: "favorite_tours", foreignKey: "tour_id" });
  favorite_tours.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(favorite_tours, {
    as: "favorite_tours",
    foreignKey: "user_id",
  });

  return {
    banners,
    booking_tour,
    combo,
    combo_booking_items,
    combo_bookings,
    combo_items,
    contacts,
    destinations,
    favorite_tours,
    guides,
    payments,
    regions,
    rooms_hotel,
    service_booking_detail,
    service_bookings,
    service_hotel,
    service_images,
    service_item_images,
    service_transport,
    service_type,
    services,
    suppliers,
    tour,
    tour_booking_customers,
    tour_departures,
    tour_guides,
    tour_images,
    tour_notes,
    tour_prices,
    tour_reviews,
    tour_schedules,
    tour_type,
    user_points,
    user_vouchers,
    users,
    vouchers,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
