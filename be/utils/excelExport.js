/**
 * Excel Export Utility for booking details
 */

const ExcelJS = require("exceljs");

/**
 * Export booking to Excel file
 * @param {Object} booking - Booking data with all relations
 * @returns {Promise<Buffer>} Excel file buffer
 */
exports.exportBookingToExcel = async (booking) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Thông tin đặt tour");

  // Set column widths
  worksheet.columns = [{ width: 30 }, { width: 50 }];

  // Title
  worksheet.mergeCells("A1:B1");
  const titleCell = worksheet.getCell("A1");
  titleCell.value = "THÔNG TIN ĐẶT TOUR";
  titleCell.font = { size: 18, bold: true, color: { argb: "FFFFFFFF" } };
  titleCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF4472C4" },
  };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  worksheet.getRow(1).height = 30;

  worksheet.addRow([]);

  // Booking Information Section
  const bookingHeaderRow = worksheet.addRow(["THÔNG TIN ĐƠN HÀNG"]);
  worksheet.mergeCells(
    `A${bookingHeaderRow.number}:B${bookingHeaderRow.number}`
  );
  bookingHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  bookingHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  bookingHeaderRow.height = 25;

  worksheet.addRow(["Mã đơn hàng:", booking.id]);
  worksheet.addRow([
    "Ngày đặt:",
    new Date(booking.booking_date).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  ]);
  worksheet.addRow(["Trạng thái:", booking.status]);
  worksheet.addRow([]);

  // Customer Information Section
  const customerHeaderRow = worksheet.addRow(["THÔNG TIN KHÁCH HÀNG"]);
  worksheet.mergeCells(
    `A${customerHeaderRow.number}:B${customerHeaderRow.number}`
  );
  customerHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  customerHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  customerHeaderRow.height = 25;

  worksheet.addRow(["Tên khách hàng:", booking.user?.name || "N/A"]);
  worksheet.addRow(["Email:", booking.user?.email || "N/A"]);
  worksheet.addRow(["Số điện thoại:", booking.user?.phone || "N/A"]);
  worksheet.addRow(["Địa chỉ:", booking.user?.address || "N/A"]);
  worksheet.addRow(["Quốc gia:", booking.user?.country || "N/A"]);

  // Note Section
  if (booking.note) {
    const noteRow = worksheet.addRow(["Ghi chú:", booking.note]);
    noteRow.font = { italic: true };
  }
  worksheet.addRow([]);

  // Tour Information Section
  const tourHeaderRow = worksheet.addRow(["THÔNG TIN TOUR"]);
  worksheet.mergeCells(`A${tourHeaderRow.number}:B${tourHeaderRow.number}`);
  tourHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  tourHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  tourHeaderRow.height = 25;

  worksheet.addRow(["Tên tour:", booking.tour?.name || "N/A"]);

  // Add tour description if available
  if (booking.tour?.description) {
    const descRow = worksheet.addRow(["Mô tả:", booking.tour.description]);
    descRow.getCell(2).alignment = { wrapText: true, vertical: "top" };
    descRow.height = 60;
  }

  // Add tour duration
  if (booking.tour?.duration_days) {
    worksheet.addRow([
      "Thời gian:",
      `${booking.tour.duration_days} ngày / ${booking.tour.duration_nights} đêm`,
    ]);
  }

  // Departure Information
  worksheet.addRow([
    "Ngày khởi hành:",
    booking.departure?.departure_date
      ? new Date(booking.departure.departure_date).toLocaleDateString("vi-VN", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "N/A",
  ]);

  if (booking.departure?.adult_price) {
    worksheet.addRow([
      "Giá người lớn:",
      Number(booking.departure.adult_price).toLocaleString("vi-VN") + " VNĐ",
    ]);
  }

  if (booking.departure?.available_seats !== undefined) {
    worksheet.addRow(["Số chỗ còn lại:", booking.departure.available_seats]);
  }

  worksheet.addRow([]);

  // Passengers Section
  const passengerHeaderRow = worksheet.addRow(["DANH SÁCH HÀNH KHÁCH"]);
  worksheet.mergeCells(
    `A${passengerHeaderRow.number}:F${passengerHeaderRow.number}`
  );
  passengerHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  passengerHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  passengerHeaderRow.height = 25;

  // Passenger table header
  const headerRow = worksheet.addRow([
    "STT",
    "Họ tên",
    "Ngày sinh",
    "Tuổi",
    "Giới tính",
    "Giá",
  ]);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF5B9BD5" },
  };
  headerRow.height = 20;

  // Set column widths for passenger table
  worksheet.getColumn(1).width = 8;
  worksheet.getColumn(2).width = 25;
  worksheet.getColumn(3).width = 15;
  worksheet.getColumn(4).width = 8;
  worksheet.getColumn(5).width = 12;
  worksheet.getColumn(6).width = 18;

  // Passenger data
  if (
    booking.tour_booking_customers &&
    booking.tour_booking_customers.length > 0
  ) {
    booking.tour_booking_customers.forEach((customer, index) => {
      const row = worksheet.addRow([
        index + 1,
        customer.full_name,
        new Date(customer.birthday).toLocaleDateString("vi-VN"),
        customer.age,
        customer.gender,
        Number(customer.price_applied).toLocaleString("vi-VN") + " VNĐ",
      ]);

      // Alternate row colors
      if (index % 2 === 0) {
        row.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFE7E6E6" },
        };
      }
    });
  } else {
    worksheet.addRow(["", "Không có thông tin hành khách", "", "", "", ""]);
  }

  worksheet.addRow([]);

  // Quantity Summary
  const quantityHeaderRow = worksheet.addRow(["SỐ LƯỢNG HÀNH KHÁCH"]);
  worksheet.mergeCells(
    `A${quantityHeaderRow.number}:B${quantityHeaderRow.number}`
  );
  quantityHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  quantityHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  quantityHeaderRow.height = 25;

  worksheet.addRow(["Người lớn:", `${booking.adult_quantity || 0} người`]);
  worksheet.addRow(["Trẻ em:", `${booking.child_quantity || 0} người`]);
  worksheet.addRow(["Trẻ nhỏ:", `${booking.toddler_quantity || 0} người`]);
  worksheet.addRow(["Em bé:", `${booking.infant_quantity || 0} người`]);
  worksheet.addRow([
    "Tổng số người:",
    `${
      (booking.adult_quantity || 0) +
      (booking.child_quantity || 0) +
      (booking.toddler_quantity || 0) +
      (booking.infant_quantity || 0)
    } người`,
  ]);
  worksheet.addRow([]);

  // Price Summary Section
  const priceHeaderRow = worksheet.addRow(["TỔNG KẾT THANH TOÁN"]);
  worksheet.mergeCells(`A${priceHeaderRow.number}:B${priceHeaderRow.number}`);
  priceHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  priceHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  priceHeaderRow.height = 25;

  worksheet.addRow([
    "Tổng tiền:",
    Number(booking.total_price).toLocaleString("vi-VN") + " VNĐ",
  ]);

  if (booking.discount_amount && booking.discount_amount > 0) {
    const discountRow = worksheet.addRow([
      "Giảm giá:",
      Number(booking.discount_amount).toLocaleString("vi-VN") + " VNĐ",
    ]);
    discountRow.getCell(2).font = { color: { argb: "FFFF0000" } };
  }

  const finalRow = worksheet.addRow([
    "Thành tiền:",
    Number(booking.final_price).toLocaleString("vi-VN") + " VNĐ",
  ]);
  finalRow.font = { bold: true, size: 14 };
  finalRow.getCell(2).font = {
    bold: true,
    size: 14,
    color: { argb: "FF00B050" },
  };
  finalRow.height = 25;

  // Payment Information
  worksheet.addRow([]);
  const paymentHeaderRow = worksheet.addRow(["THÔNG TIN THANH TOÁN"]);
  worksheet.mergeCells(
    `A${paymentHeaderRow.number}:B${paymentHeaderRow.number}`
  );
  paymentHeaderRow.getCell(1).font = {
    bold: true,
    size: 14,
    color: { argb: "FFFFFFFF" },
  };
  paymentHeaderRow.getCell(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF70AD47" },
  };
  paymentHeaderRow.height = 25;

  worksheet.addRow(["Phương thức:", booking.payment?.method || "N/A"]);
  worksheet.addRow([
    "Trạng thái thanh toán:",
    booking.payment?.status || "N/A",
  ]);
  if (booking.payment?.transaction_code) {
    worksheet.addRow(["Mã giao dịch:", booking.payment.transaction_code]);
  }

  // Add footer
  worksheet.addRow([]);
  worksheet.addRow([]);
  const footerRow = worksheet.addRow([
    "",
    "Cảm ơn quý khách đã sử dụng dịch vụ của HuyViVu Travel!",
  ]);
  worksheet.mergeCells(`A${footerRow.number}:B${footerRow.number}`);
  footerRow.getCell(1).font = {
    italic: true,
    size: 11,
    color: { argb: "FF808080" },
  };
  footerRow.getCell(1).alignment = { horizontal: "center" };

  // Generate buffer
  const buffer = await workbook.xlsx.writeBuffer();
  return buffer;
};
