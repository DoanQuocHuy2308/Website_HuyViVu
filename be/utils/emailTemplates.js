/**
 * Professional Email Templates for HuyViVu Travel
 */

/**
 * Base email template with modern design
 */
const getEmailTemplate = (content) => {
  return `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HuyViVu Travel</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f3f4f6; color: #333; line-height: 1.6;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); margin-top: 10px; margin-bottom: 20px;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%); padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: 0.5px;">HUYVIVU TRAVEL</h1>
            <p style="color: #e0e7ff; margin: 5px 0 0; font-size: 14px; opacity: 0.9;">Hành trình vạn dặm bắt đầu từ bước chân đầu tiên</p>
        </div>

        <!-- Content -->
        <div style="padding: 30px;">
            ${content}
        </div>

        <!-- Footer -->
        <div style="background-color: #f9fafb; padding: 25px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; font-weight: 500;">HuyViVu Travel - Du lịch trọn vẹn</p>
            <p style="margin: 0 0 15px; color: #9ca3af; font-size: 12px;">Hotline: 1900-xxxx | Email: support@huyvivutravel.com</p>
            <div style="display: inline-block; padding: 10px 0; border-top: 1px solid #e5e7eb; width: 100%;">
                <p style="margin: 0; color: #9ca3af; font-size: 11px;">© 2025 HuyViVu Travel. All rights reserved.</p>
            </div>
            <div style="margin-top: 10px;">
                <a href="#" style="color: #2E7D32; text-decoration: none; font-size: 12px; margin: 0 5px;">Trang chủ</a> |
                <a href="#" style="color: #2E7D32; text-decoration: none; font-size: 12px; margin: 0 5px;">Chính sách</a> |
                <a href="#" style="color: #2E7D32; text-decoration: none; font-size: 12px; margin: 0 5px;">Liên hệ</a>
            </div>
        </div>
    </div>
</body>
</html>
    `;
};

/**
 * Helper to generate info row
 */
const infoRow = (label, value, highlight = false) => `
    <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6b7280; font-size: 14px; width: 40%;">${label}</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: ${
          highlight ? "#2E7D32" : "#111827"
        }; font-size: 14px; font-weight: ${
  highlight ? "600" : "500"
}; text-align: right;">${value}</td>
    </tr>
`;

/**
 * Booking confirmation email template
 */
exports.getBookingConfirmationTemplate = (booking, user, tour) => {
  const content = `
        <div style="text-align: center; margin-bottom: 25px;">
            <div style="background-color: #ecfdf5; color: #047857; display: inline-block; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                ✅ Đặt tour thành công
            </div>
        </div>
        
        <h2 style="color: #1f2937; margin-top: 0; font-size: 22px; font-weight: 700;">Xin chào ${
          user.name
        },</h2>
        <p style="color: #4b5563; margin-bottom: 25px;">Cảm ơn bạn đã lựa chọn <strong>HuyViVu Travel</strong>. Đơn đặt tour của bạn đã được ghi nhận.</p>
        
        <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; margin-bottom: 25px;">
            <div style="background-color: #f9fafb; padding: 12px 20px; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0; font-size: 16px; color: #374151; text-transform: uppercase; font-weight: 600;">📋 Thông tin đơn hàng</h3>
            </div>
            <div style="padding: 0 20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                    ${infoRow("Mã đơn hàng", booking.id, true)}
                    ${infoRow("Tour", tour.name)}
                    ${infoRow(
                      "Ngày đặt",
                      new Date(booking.booking_date).toLocaleDateString("vi-VN")
                    )}
                    ${infoRow(
                      "Tổng tiền",
                      `${Number(booking.final_price).toLocaleString(
                        "vi-VN"
                      )} VNĐ`,
                      true
                    )}
                    ${infoRow("Thanh toán", booking.payment?.method || "N/A")}
                    ${
                      booking.payment?.transaction_code
                        ? infoRow("Mã GD", booking.payment.transaction_code)
                        : ""
                    }
                    ${
                      booking.payment?.createdAt
                        ? infoRow(
                            "Thời gian",
                            new Date(booking.payment.createdAt).toLocaleString(
                              "vi-VN"
                            )
                          )
                        : ""
                    }
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6b7280; font-size: 14px;">Trạng thái</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; text-align: right;">
                            <span style="background-color: #fffbeb; color: #b45309; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">${
                              booking.status
                            }</span>
                        </td>
                    </tr>
                    ${
                      booking.note
                        ? `
                    <tr>
                        <td style="padding: 10px 0; color: #6b7280; font-size: 14px; vertical-align: top;">Ghi chú</td>
                        <td style="padding: 10px 0; color: #374151; font-size: 14px; font-style: italic; text-align: right;">${booking.note}</td>
                    </tr>`
                        : ""
                    }
                </table>
            </div>
        </div>
        
        <div style="background-color: #f0fdf4; border-radius: 8px; padding: 15px; display: flex; align-items: start; margin-bottom: 25px;">
            <div style="color: #16a34a; font-size: 20px; margin-right: 12px;">📎</div>
            <div>
                <strong style="color: #15803d; display: block; margin-bottom: 4px; font-size: 14px;">Tệp đính kèm</strong>
                <p style="margin: 0; color: #14532d; font-size: 13px;">Chi tiết đơn hàng đã được gửi kèm trong email này dưới dạng PDF. Vui lòng kiểm tra.</p>
            </div>
        </div>
        
        <div style="text-align: center;">
            <a href="#" style="background-color: #2E7D32; color: #ffffff; padding: 12px 25px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px; display: inline-block;">Xem đơn hàng của tôi</a>
        </div>
    `;

  return getEmailTemplate(content);
};

/**
 * Booking approval email template
 */
exports.getBookingApprovalTemplate = (booking, user, tour) => {
  const content = `
        <div style="text-align: center; margin-bottom: 25px;">
            <div style="background-color: #ecfdf5; color: #047857; display: inline-block; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                🎉 Đã xác nhận thành công
            </div>
        </div>
        
        <h2 style="color: #1f2937; margin-top: 0; font-size: 22px; font-weight: 700;">Tuyệt vời, ${
          user.name
        }!</h2>
        <p style="color: #4b5563; margin-bottom: 25px;">Đơn đặt tour <strong>${
          tour.name
        }</strong> của bạn đã chính thức được xác nhận. Hãy chuẩn bị hành lý và sẵn sàng cho chuyến đi nhé!</p>
        
        <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; margin-bottom: 25px;">
            <div style="background-color: #f9fafb; padding: 12px 20px; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0; font-size: 16px; color: #374151; text-transform: uppercase; font-weight: 600;">🔖 Chi tiết xác nhận</h3>
            </div>
            <div style="padding: 0 20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                    ${infoRow("Mã đơn hàng", booking.id, true)}
                    ${infoRow(
                      "Khởi hành",
                      new Date(
                        booking.departure?.departure_date ||
                          booking.booking_date
                      ).toLocaleDateString("vi-VN")
                    )}
                    ${infoRow(
                      "Thanh toán",
                      `${Number(booking.final_price).toLocaleString(
                        "vi-VN"
                      )} VNĐ`
                    )}
                    ${
                      booking.payment?.transaction_code
                        ? infoRow("Mã GD", booking.payment.transaction_code)
                        : ""
                    }
                </table>
            </div>
        </div>
        
        <p style="color: #6b7280; font-size: 14px; text-align: center; margin-bottom: 30px;">
            File thông tin chi tiết (Vé điện tử) đã được đính kèm trong email này.
        </p>

        <div style="text-align: center;">
            <p style="color: #2E7D32; font-weight: 600; margin-bottom: 5px;">HuyViVu Travel kính chúc quý khách một chuyến đi vui vẻ!</p>
            <span style="font-size: 24px;">✈️ 🌴 📸</span>
        </div>
    `;

  return getEmailTemplate(content);
};

/**
 * Booking rejection email template
 */
exports.getBookingRejectionTemplate = (booking, user, tour, reason) => {
  const content = `
        <div style="text-align: center; margin-bottom: 25px;">
            <div style="background-color: #fef2f2; color: #b91c1c; display: inline-block; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                ⚠️ Đơn hàng không thành công
            </div>
        </div>
        
        <h2 style="color: #1f2937; margin-top: 0; font-size: 22px; font-weight: 700;">Xin chào ${
          user.name
        },</h2>
        <p style="color: #4b5563; margin-bottom: 20px;">Rất tiếc, chúng tôi không thể xác nhận đơn đặt tour <strong>${
          tour.name
        }</strong> của bạn tại thời điểm này.</p>
        
        <div style="background-color: #fff1f2; border-left: 4px solid #f43f5e; padding: 15px; border-radius: 4px; margin-bottom: 25px;">
            <strong style="color: #9f1239; display: block; margin-bottom: 5px; font-size: 14px;">Lý do hủy/từ chối:</strong>
            <p style="margin: 0; color: #be123c; font-size: 14px;">${
              reason || "Do sự cố không mong muốn hoặc hết chỗ."
            }</p>
        </div>
        
        <p style="color: #4b5563; margin-bottom: 25px; font-size: 14px;">
            Nếu bạn đã thanh toán, bộ phận kế toán sẽ liên hệ để hoàn tiền trong vòng 24h làm việc. Vui lòng liên hệ hotline <strong>1900-xxxx</strong> nếu cần hỗ trợ gấp.
        </p>
        
        <div style="text-align: center;">
            <a href="#" style="color: #2E7D32; font-weight: 600; text-decoration: none; font-size: 14px;">← Quay lại tìm chuyến đi khác</a>
        </div>
    `;

  return getEmailTemplate(content);
};

/**
 * Cancellation confirmation email template
 */
exports.getCancellationTemplate = (booking, user, tour, refundAmount) => {
  const content = `
        <div style="text-align: center; margin-bottom: 25px;">
            <div style="background-color: #f3f4f6; color: #374151; display: inline-block; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                🔄 Xác nhận hủy tour
            </div>
        </div>
        
        <h2 style="color: #1f2937; margin-top: 0; font-size: 22px; font-weight: 700;">Chào ${
          user.name
        },</h2>
        <p style="color: #4b5563; margin-bottom: 25px;">Yêu cầu hủy tour <strong>${
          tour.name
        }</strong> của bạn đã được xử lý thành công.</p>
        
        <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; margin-bottom: 25px;">
            <div style="background-color: #f9fafb; padding: 12px 20px; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0; font-size: 16px; color: #374151; text-transform: uppercase; font-weight: 600;">💰 Thông tin hoàn tiền</h3>
            </div>
            <div style="padding: 0 20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                    ${infoRow("Mã đơn hàng", booking.id)}
                    ${infoRow(
                      "Số tiền hoàn lại",
                      `${Number(refundAmount).toLocaleString("vi-VN")} VNĐ`,
                      true
                    )}
                </table>
            </div>
        </div>
        
        <div style="background-color: #eff6ff; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
            <p style="margin: 0; color: #1e40af; font-size: 13px;">
                <strong>Lưu ý:</strong> Tiền sẽ về tài khoản của bạn trong vòng <strong>7-10 ngày làm việc</strong> tùy thuộc vào ngân hàng.
            </p>
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
            <p style="color: #9ca3af; font-size: 14px;">Hy vọng sẽ sớm được phục vụ bạn trong những hành trình tiếp theo.</p>
        </div>
    `;

  return getEmailTemplate(content);
};
