var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var authRouter = require("./routes/auth");
var regionsRouter = require("./routes/regions");
var destinationsRouter = require("./routes/destinations");
var tourTypeRouter = require("./routes/tour_type");
var tourRouter = require("./routes/tour");
var tourImagesRouter = require("./routes/tour_images");
var tourSchedulesRouter = require("./routes/tour_schedules");
var tourNotesRouter = require("./routes/tour_notes");
var tourReviewsRouter = require("./routes/tour_reviews");
var tourDeparturesRouter = require("./routes/tour_departures");
var tourPricesRouter = require("./routes/tour_prices");
var vouchersRouter = require("./routes/vouchers");
var userVouchersRouter = require("./routes/user_vouchers");
var paymentsRouter = require("./routes/payments");
var guidesRouter = require("./routes/guides");
var userPointsRouter = require("./routes/user_points");
var bookingTourRouter = require("./routes/booking_tour");
var suppliersRouter = require("./routes/suppliers");
var bannersRouter = require("./routes/banners");
var bannersRouter = require("./routes/banners");
var favoriteToursRouter = require("./routes/favorite_tours");
var serviceTypeRouter = require("./routes/service_type");
var servicesRouter = require("./routes/services");
var serviceImagesRouter = require("./routes/service_images");
var serviceBookingsRouter = require("./routes/service_bookings");
var contactsRouter = require("./routes/contacts");
var statisticsRouter = require("./routes/statistics");
var zalopayRouter = require("./routes/zalopay");
var chatbotRouter = require("./routes/chatbot");
const { sequelize, connectDB } = require("./config/database");
const initModels = require("./models/init-models");
// Initialize models and associations
connectDB();
initModels(sequelize);

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(cors());
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/auth", authRouter);
app.use("/regions", regionsRouter);
app.use("/destinations", destinationsRouter);
app.use("/tour-types", tourTypeRouter);
app.use("/tours", tourRouter);
app.use("/tour-images", tourImagesRouter);
app.use("/tour-schedules", tourSchedulesRouter);
app.use("/tour-notes", tourNotesRouter);
app.use("/tour-reviews", tourReviewsRouter);
app.use("/tour-departures", tourDeparturesRouter);
app.use("/tour-prices", tourPricesRouter);
app.use("/vouchers", vouchersRouter);
app.use("/user-vouchers", userVouchersRouter);
app.use("/payments", paymentsRouter);
app.use("/guides", guidesRouter);
app.use("/user-points", userPointsRouter);
app.use("/booking-tour", bookingTourRouter);
app.use("/suppliers", suppliersRouter);
app.use("/banners", bannersRouter);
app.use("/favorite-tours", favoriteToursRouter);
app.use("/service-type", serviceTypeRouter);
app.use("/services", servicesRouter);
app.use("/service-images", serviceImagesRouter);
app.use("/service-bookings", serviceBookingsRouter);
app.use("/contacts", contactsRouter);
app.use("/statistics", statisticsRouter);
app.use("/zalopay", zalopayRouter);
app.use("/chatbot", chatbotRouter);
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});
module.exports = app;
