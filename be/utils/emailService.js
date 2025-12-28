/**
 * Email Service for sending booking notifications with attachments
 */

const { sendEmail } = require("../middleware/email");
const { exportBookingToPDF } = require("./pdfExport");
const {
  getBookingConfirmationTemplate,
  getBookingApprovalTemplate,
  getBookingRejectionTemplate,
  getCancellationTemplate,
} = require("./emailTemplates");

/**
 * Send booking confirmation email with PDF attachment
 */
exports.sendBookingConfirmation = async (booking, user, tour) => {
  try {
    const subject = `✅ Xác nhận đặt tour - ${tour.name}`;
    const htmlContent = getBookingConfirmationTemplate(booking, user, tour);

    // Generate PDF file
    const pdfBuffer = await exportBookingToPDF(booking);

    // Prepare attachment
    const attachments = [
      {
        filename: `DonHang_${booking.id}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ];

    await sendEmail(user.email, subject, htmlContent, attachments);
    console.log("Booking confirmation email sent to:", user.email);
  } catch (error) {
    console.error("Error sending booking confirmation email:", error);
    // Don't throw error - email failure shouldn't break booking
  }
};

/**
 * Send booking approval email with PDF attachment
 */
exports.sendBookingApproval = async (booking, user, tour) => {
  try {
    const subject = `🎉 Đơn đặt tour đã được xác nhận - ${tour.name}`;
    const htmlContent = getBookingApprovalTemplate(booking, user, tour);

    // Generate PDF file
    const pdfBuffer = await exportBookingToPDF(booking);

    // Prepare attachment
    const attachments = [
      {
        filename: `DonHang_${booking.id}_DaXacNhan.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ];

    await sendEmail(user.email, subject, htmlContent, attachments);
    console.log("Booking approval email sent to:", user.email);
  } catch (error) {
    console.error("Error sending booking approval email:", error);
  }
};

/**
 * Send booking rejection email
 */
exports.sendBookingRejection = async (booking, user, tour, reason) => {
  try {
    const subject = `⚠️ Thông báo về đơn đặt tour - ${tour.name}`;
    const htmlContent = getBookingRejectionTemplate(
      booking,
      user,
      tour,
      reason
    );

    await sendEmail(user.email, subject, htmlContent);
    console.log("Booking rejection email sent to:", user.email);
  } catch (error) {
    console.error("Error sending booking rejection email:", error);
  }
};

/**
 * Send cancellation confirmation email
 */
exports.sendCancellationConfirmation = async (
  booking,
  user,
  tour,
  refundAmount
) => {
  try {
    const subject = `🔄 Xác nhận hủy đơn tour - ${tour.name}`;
    const htmlContent = getCancellationTemplate(
      booking,
      user,
      tour,
      refundAmount
    );

    await sendEmail(user.email, subject, htmlContent);
    console.log("Cancellation email sent to:", user.email);
  } catch (error) {
    console.error("Error sending cancellation email:", error);
  }
};

const { exportServiceBookingToPDF } = require("./pdfExport");

/**
 * Send SERVICE booking confirmation email
 */
exports.sendServiceBookingConfirmation = async (booking, user) => {
  try {
    const {
      getServiceBookingConfirmationTemplate,
    } = require("./emailTemplates");

    const subject = `✅ Xác nhận đặt dịch vụ - ${booking.id}`;
    const htmlContent = getServiceBookingConfirmationTemplate(booking, user);

    const pdfBuffer = await exportServiceBookingToPDF(booking);

    const attachments = [
      {
        filename: `DichVu_${booking.id}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ];

    await sendEmail(user.email, subject, htmlContent, attachments);
  } catch (error) {
    console.error("Error sending service confirmation email:", error);
  }
};

/**
 * Send SERVICE booking approval email
 */
exports.sendServiceBookingApproval = async (booking, user) => {
  try {
    const { getServiceBookingApprovalTemplate } = require("./emailTemplates");

    const subject = `🎉 Đơn dịch vụ đã được xác nhận - ${booking.id}`;
    const htmlContent = getServiceBookingApprovalTemplate(booking, user);

    const pdfBuffer = await exportServiceBookingToPDF(booking);

    const attachments = [
      {
        filename: `DichVu_${booking.id}_Confirmed.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ];

    await sendEmail(user.email, subject, htmlContent, attachments);
  } catch (error) {
    console.error("Error sending service approval email:", error);
  }
};
