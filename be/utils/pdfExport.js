const PDFDocument = require("pdfkit");

// --- Configuration ---
const fontRegular = "C:/Windows/Fonts/arial.ttf";
const fontBold = "C:/Windows/Fonts/arialbd.ttf";
const fontItalic = "C:/Windows/Fonts/ariali.ttf";

// Colors (Green Theme)
const primaryColor = "#2E7D32";
const secondaryColor = "#4CAF50";
const accentColor = "#81C784";
const textColor = "#2c3e50";
const lightGray = "#f8f9fa";
const borderColor = "#e9ecef";

// --- Shared Helper Functions ---

const checkPageBreak = (doc, heightNeeded) => {
  // Leave space for footer (90px) + minimal margin
  if (doc.y + heightNeeded > doc.page.height - 100) {
    doc.addPage();
    return true;
  }
  return false;
};

const drawSectionHeader = (doc, text, heightOfFirstItem = 40) => {
  // Check if header + first item fits
  checkPageBreak(doc, 60 + heightOfFirstItem);

  doc.moveDown(1.5); // Increased spacing top

  const startX = 50;

  doc
    .font(fontBold)
    .fontSize(12)
    .fillColor(primaryColor)
    .text(text.toUpperCase(), startX, doc.y); // Explicit X

  doc
    .strokeColor(secondaryColor)
    .lineWidth(2)
    .moveTo(startX, doc.y + 5)
    .lineTo(startX + 50, doc.y + 5)
    .stroke();

  doc.moveDown(1); // Increased spacing bottom
};

const drawRow = (doc, label, value, isPrice = false) => {
  const labelWidth = 140;
  const valueWidth = 350;
  const startX = 50;

  doc.font(fontRegular).fontSize(10);

  // Calculate height
  const valueHeight = doc.heightOfString(value || "", { width: valueWidth });
  const labelHeight = doc.heightOfString(label, { width: labelWidth });
  const rowHeight = Math.max(valueHeight, labelHeight) + 6; // Compact padding

  checkPageBreak(doc, rowHeight);

  const y = doc.y;

  // Draw Label
  doc.fillColor("#7f8c8d").text(label, startX, y, { width: labelWidth });

  // Draw Value
  doc
    .fillColor(isPrice ? "#e74c3c" : textColor)
    .font(isPrice ? fontBold : fontRegular)
    .text(value || "", startX + 150, y, { width: valueWidth, align: "left" }); // Removed weird y offset

  // Move to next line based on tallest element
  doc.y = y + Math.max(valueHeight, labelHeight) + 4;

  // Separator
  doc
    .strokeColor(borderColor)
    .lineWidth(0.5)
    .moveTo(startX, doc.y)
    .lineTo(545, doc.y)
    .stroke();
  doc.y += 4; // Spacing after line
};

const drawHeader = (doc, id, title = "VÉ ĐIỆN TỬ") => {
  doc.rect(0, 0, 595.28, 110).fill(primaryColor);

  doc
    .font(fontBold)
    .fontSize(26)
    .fillColor("white")
    .text("HUYVIVU TRAVEL", 50, 35, { align: "left" });

  doc
    .font(fontRegular)
    .fontSize(9)
    .fillColor("#e8f5e9")
    .text("Hành trình vạn dặm bắt đầu từ bước chân đầu tiên", 50, 70, {
      align: "left",
    });

  doc
    .fontSize(18)
    .fillColor("white")
    .text(title, 0, 40, { align: "right", width: 545 });
  doc.fontSize(10).text(`Mã: #${id.substring(0, 8).toUpperCase()}`, 0, 70, {
    align: "right",
    width: 545,
  });

  doc.y = 130; // Closer start
};

const drawFooter = (doc) => {
  const pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i);

    // Save original margins
    const originalMargins = { ...doc.page.margins };

    // Set margins to 0 to prevent auto-page break when drawing in footer area
    doc.page.margins = { top: 0, bottom: 0, left: 0, right: 0 };

    const footerY = doc.page.height - 80; // Compact footer

    doc.rect(0, footerY, 595.28, 80).fill(lightGray);

    doc
      .font(fontBold)
      .fontSize(10)
      .fillColor(primaryColor)
      .text("CÔNG TY TNHH DU LỊCH HUYVIVU", 50, footerY + 15, {
        align: "center",
      });

    doc
      .font(fontRegular)
      .fontSize(9)
      .fillColor("#7f8c8d")
      .text("Địa chỉ: Hà Nội, Việt Nam", 50, footerY + 30, { align: "center" })
      .text(
        "Hotline: 1900-xxxx | Email: support@huyvivu.com | Website: www.huyvivu.com",
        50,
        footerY + 45,
        { align: "center" }
      );

    // Restore margins
    doc.page.margins = originalMargins;
  }
};

const drawStatus = (doc, status) => {
  const statusY = doc.y;
  doc
    .font(fontRegular)
    .fontSize(10)
    .fillColor("#7f8c8d")
    .text("Trạng thái", 50, statusY);

  let statusColor = "#f39c12";
  if (status === "Confirmed") statusColor = "#27ae60";
  if (status === "Cancelled") statusColor = "#c0392b";

  const badgeWidth = doc.widthOfString(status) + 20;
  doc.rect(200, statusY - 2, badgeWidth, 16).fill(statusColor);
  doc
    .fillColor("white")
    .font(fontBold)
    .text(status, 200, statusY, { width: badgeWidth, align: "center" });
  doc.moveDown(1.5);
};

const drawNote = (doc, note) => {
  if (note) {
    checkPageBreak(doc, 50);
    doc.rect(50, doc.y, 495, 35).fill("#fffde7"); // Lighter yellow

    const noteY = doc.y;
    doc
      .font(fontBold)
      .fontSize(9)
      .fillColor("#f57f17")
      .text("GHI CHÚ:", 60, noteY + 12);
    doc
      .font(fontRegular)
      .fillColor("#333")
      .text(note, 120, noteY + 12, { width: 410 });
    doc.moveDown(2.5);
  }
};

const drawPaymentSummary = (doc, total, discount, final) => {
  checkPageBreak(doc, 90);

  const summaryBoxY = doc.y;
  doc.rect(300, summaryBoxY, 245, 85).stroke(borderColor); // Reduced height

  let sumY = summaryBoxY + 10;

  const drawSummaryRow = (label, value, isTotal = false) => {
    doc
      .font(isTotal ? fontBold : fontRegular)
      .fontSize(isTotal ? 11 : 9)
      .fillColor(isTotal ? primaryColor : textColor)
      .text(label, 315, sumY);

    doc.text(value, 315, sumY, { width: 215, align: "right" });
    sumY += 20;
  };

  drawSummaryRow("Tổng tiền:", `${Number(total).toLocaleString("vi-VN")} VNĐ`);

  if (discount) {
    doc.fillColor("#e74c3c");
    doc.text("Giảm giá:", 315, sumY);
    doc.text(`-${Number(discount).toLocaleString("vi-VN")} VNĐ`, 315, sumY, {
      width: 215,
      align: "right",
    });
    sumY += 20;
    doc.fillColor(textColor);
  }

  doc
    .moveTo(315, sumY - 5)
    .lineTo(530, sumY - 5)
    .strokeColor(borderColor)
    .stroke();
  sumY += 5;

  drawSummaryRow(
    "THÀNH TIỀN:",
    `${Number(final).toLocaleString("vi-VN")} VNĐ`,
    true
  );
};

const drawSignature = (doc) => {
  checkPageBreak(doc, 120);
  doc.moveDown(2);

  const y = doc.y;
  const date = new Date();
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  // Right side date
  doc
    .font(fontItalic)
    .fontSize(10)
    .fillColor(textColor)
    .text(`Ngày ${day} tháng ${month} năm ${year}`, 350, y, {
      width: 200,
      align: "center",
    });

  doc.moveDown(0.5);
  const signatureY = doc.y;

  // Left side
  doc
    .font(fontBold)
    .text("NGƯỜI LẬP PHIẾU", 50, signatureY, { width: 200, align: "center" });
  doc
    .font(fontItalic)
    .fontSize(9)
    .text("(Ký, ghi rõ họ tên)", 50, signatureY + 15, {
      width: 200,
      align: "center",
    });

  // Right side
  doc
    .font(fontBold)
    .fontSize(10)
    .text("GIÁM ĐỐC CÔNG TY HUY VI VU", 350, signatureY, {
      width: 200,
      align: "center",
    });
  doc
    .font(fontItalic)
    .fontSize(9)
    .text("(Ký, đóng dấu)", 350, signatureY + 15, {
      width: 200,
      align: "center",
    });

  doc.moveDown(4); // Space for signature

  const nameY = doc.y;
  doc.font(fontBold).fontSize(11).text("Doãn Quốc Huy", 350, nameY, {
    width: 200,
    align: "center",
  });
};

/**
 * Export Tour Booking
 */
exports.exportBookingToPDF = (booking) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 40, size: "A4", bufferPages: true }); // Reduced margin
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    drawHeader(doc, booking.id);

    // 1. Info & Customer (Grouped loosely)
    drawSectionHeader(doc, "THÔNG TIN CHUNG", 80);

    // Two column layout simulation for compactness? No, stick to rows for now but compact.
    drawRow(doc, "Mã đơn hàng", booking.id);
    drawRow(
      doc,
      "Ngày đặt",
      new Date(booking.booking_date).toLocaleDateString("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    );
    drawStatus(doc, booking.status);

    drawRow(doc, "Khách hàng", booking.user?.name);
    drawRow(
      doc,
      "Email/SĐT",
      `${booking.user?.email || ""} - ${booking.user?.phone || ""}`
    );
    drawRow(doc, "Địa chỉ", booking.user?.address || "N/A");
    doc.moveDown(0.5);

    // 2. Tour Info
    drawSectionHeader(doc, "THÔNG TIN CHUYẾN ĐI", 80);
    drawRow(doc, "Tên tour", booking.tour?.name);
    drawRow(
      doc,
      "Mã tour",
      booking.tour?.id
        ? `#${booking.tour.id.substring(0, 8).toUpperCase()}`
        : "N/A"
    );
    const durationText = `${booking.tour?.duration_days || 0} ngày - ${
      booking.tour?.duration_nights || 0
    } đêm`;
    drawRow(doc, "Thời gian", durationText);
    drawRow(
      doc,
      "Khởi hành",
      booking.departure?.departure_date
        ? new Date(booking.departure.departure_date).toLocaleDateString(
            "vi-VN",
            { weekday: "long", year: "numeric", month: "long", day: "numeric" }
          )
        : "N/A"
    );
    if (booking.tour?.start_location)
      drawRow(doc, "Điểm đi", booking.tour.start_location);
    doc.moveDown(0.5);

    // Payment Info
    if (booking.payment) {
      checkPageBreak(doc, 80);
      drawSectionHeader(doc, "THANH TOÁN", 80);
      drawRow(doc, "Phương thức", booking.payment.method || "N/A");
      drawRow(doc, "Mã GD", booking.payment.transaction_code || "N/A");
      drawRow(doc, "Trạng thái", booking.payment.status || "N/A");
      drawRow(
        doc,
        "Thời gian",
        booking.payment.createdAt
          ? new Date(booking.payment.createdAt).toLocaleDateString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })
          : "N/A"
      );
      doc.moveDown(0.5);
    }

    drawNote(doc, booking.note);

    // Passengers
    drawSectionHeader(doc, "DANH SÁCH HÀNH KHÁCH", 80);
    const colX = [40, 70, 220, 290, 350, 430]; // Adjusted for smaller margin
    const colW = [30, 150, 70, 60, 80, 85];

    doc.rect(40, doc.y, 515, 20).fill(secondaryColor);
    doc.font(fontBold).fontSize(9).fillColor("white");
    const headerY = doc.y + 5;
    doc.text("STT", colX[0], headerY, { width: colW[0], align: "center" });
    doc.text("Họ tên", colX[1], headerY, { width: colW[1], align: "left" });
    doc.text("Ngày sinh", colX[2], headerY, { width: colW[2], align: "left" });
    doc.text("Tuổi", colX[3], headerY, { width: colW[3], align: "center" });
    doc.text("Giới tính", colX[4], headerY, {
      width: colW[4],
      align: "center",
    });
    doc.text("Giá vé", colX[5], headerY, { width: colW[5], align: "right" });

    doc.moveDown(2);

    const passengers = booking.tour_booking_customers || [];
    doc.font(fontRegular).fontSize(9).fillColor(textColor);

    passengers.forEach((p, i) => {
      checkPageBreak(doc, 20);
      const rowY = doc.y;

      if (i % 2 === 0) doc.rect(40, rowY - 5, 515, 20).fill(lightGray);
      doc.fillColor(textColor);

      doc.text((i + 1).toString(), colX[0], rowY, {
        width: colW[0],
        align: "center",
      });
      doc.text(p.full_name, colX[1], rowY, { width: colW[1], align: "left" });
      doc.text(
        new Date(p.birthday).toLocaleDateString("vi-VN"),
        colX[2],
        rowY,
        { width: colW[2], align: "left" }
      );
      doc.text(p.age.toString(), colX[3], rowY, {
        width: colW[3],
        align: "center",
      });
      doc.text(p.gender, colX[4], rowY, { width: colW[4], align: "center" });
      doc.text(Number(p.price_applied).toLocaleString("vi-VN"), colX[5], rowY, {
        width: colW[5],
        align: "right",
      });

      doc.moveDown(1.5);
    });
    doc.moveDown(1);

    drawPaymentSummary(
      doc,
      booking.total_price,
      booking.discount_amount,
      booking.final_price
    );

    drawSignature(doc);

    drawFooter(doc);
    doc.end();
  });
};

/**
 * Export Service Booking (Optimized)
 */
exports.exportServiceBookingToPDF = (booking) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 40, size: "A4", bufferPages: true });
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    drawHeader(doc, booking.id, "VÉ DỊCH VỤ");

    // Info & Customer
    drawSectionHeader(doc, "THÔNG TIN CHUNG", 80);
    drawRow(doc, "Mã đơn hàng", booking.id);
    drawRow(
      doc,
      "Ngày đặt",
      new Date(booking.booking_date).toLocaleDateString("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    );
    drawRow(doc, "Loại dịch vụ", booking.service_type?.name || "Dịch vụ khác");
    drawStatus(doc, booking.status);

    drawRow(doc, "Khách hàng", booking.user?.name);
    drawRow(
      doc,
      "Email/SĐT",
      `${booking.user?.email || ""} - ${booking.user?.phone || ""}`
    );

    drawNote(doc, booking.notes);

    // Details
    drawSectionHeader(doc, "CHI TIẾT DỊCH VỤ", 50);

    const colX = [40, 240, 340, 440];
    const colW = [190, 80, 80, 95];

    doc.rect(40, doc.y, 515, 20).fill(secondaryColor);
    doc.font(fontBold).fontSize(9).fillColor("white");
    const headerY = doc.y + 5;
    doc.text("Mô tả dịch vụ", colX[0], headerY, {
      width: colW[0],
      align: "left",
    });
    doc.text("Đơn giá", colX[1], headerY, { width: colW[1], align: "right" });
    doc.text("Số lượng", colX[2], headerY, { width: colW[2], align: "center" });
    doc.text("Thành tiền", colX[3], headerY, {
      width: colW[3],
      align: "right",
    });
    doc.moveDown(2);

    const details = booking.service_booking_details || [];
    doc.font(fontRegular).fontSize(9).fillColor(textColor);

    details.forEach((item, i) => {
      checkPageBreak(doc, 20);
      const rowY = doc.y;
      if (i % 2 === 0) doc.rect(40, rowY - 5, 515, 20).fill(lightGray);
      doc.fillColor(textColor);

      doc.text(item.description || "Chi tiết dịch vụ", colX[0], rowY, {
        width: colW[0],
        align: "left",
      });
      doc.text(Number(item.unit_price).toLocaleString("vi-VN"), colX[1], rowY, {
        width: colW[1],
        align: "right",
      });
      doc.text(item.quantity.toString(), colX[2], rowY, {
        width: colW[2],
        align: "center",
      });
      doc.text(
        Number(item.total_price).toLocaleString("vi-VN"),
        colX[3],
        rowY,
        { width: colW[3], align: "right" }
      );
      doc.moveDown(1.5);
    });
    doc.moveDown(1);

    drawPaymentSummary(
      doc,
      booking.total_price,
      booking.discount_amount,
      booking.final_price
    );

    drawFooter(doc);
    doc.end();
  });
};
