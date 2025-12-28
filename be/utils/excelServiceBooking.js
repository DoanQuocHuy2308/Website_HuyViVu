/**
 * Excel Export Utility for service booking details
 */

const ExcelJS = require('exceljs');

/**
 * Export service booking to Excel file
 * @param {Object} booking - Booking data with all relations
 * @returns {Promise<Buffer>} Excel file buffer
 */
exports.exportServiceBookingToExcel = async (booking) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Thông tin đặt dịch vụ');

    // Set column widths
    worksheet.columns = [
        { width: 30 },
        { width: 50 },
        { width: 20 },
        { width: 20 }
    ];

    // Title
    worksheet.mergeCells('A1:B1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = 'THÔNG TIN ĐẶT DỊCH VỤ';
    titleCell.font = { size: 18, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4472C4' }
    };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
    worksheet.getRow(1).height = 30;
    
    worksheet.addRow([]);

    // Booking Information Section
    const bookingHeaderRow = worksheet.addRow(['THÔNG TIN ĐƠN HÀNG']);
    worksheet.mergeCells(`A${bookingHeaderRow.number}:B${bookingHeaderRow.number}`);
    bookingHeaderRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
    bookingHeaderRow.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF70AD47' }
    };
    bookingHeaderRow.height = 25;

    worksheet.addRow(['Mã đơn hàng:', booking.id]);
    worksheet.addRow(['Ngày đặt:', new Date(booking.booking_date).toLocaleDateString('vi-VN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })]);
    worksheet.addRow(['Trạng thái:', booking.status]);
    worksheet.addRow(['Loại dịch vụ:', booking.service_type?.name || 'N/A']);
    worksheet.addRow([]);

    // Customer Information Section
    const customerHeaderRow = worksheet.addRow(['THÔNG TIN KHÁCH HÀNG']);
    worksheet.mergeCells(`A${customerHeaderRow.number}:B${customerHeaderRow.number}`);
    customerHeaderRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
    customerHeaderRow.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF70AD47' }
    };
    customerHeaderRow.height = 25;

    worksheet.addRow(['Tên khách hàng:', booking.user?.name || 'N/A']);
    worksheet.addRow(['Email:', booking.user?.email || 'N/A']);
    worksheet.addRow(['Số điện thoại:', booking.user?.phone || 'N/A']);
    worksheet.addRow([]);

    // Service Details Section
    const detailsHeaderRow = worksheet.addRow(['CHI TIẾT DỊCH VỤ']);
    worksheet.mergeCells(`A${detailsHeaderRow.number}:D${detailsHeaderRow.number}`);
    detailsHeaderRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
    detailsHeaderRow.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF70AD47' }
    };
    detailsHeaderRow.height = 25;
    
    // Table header
    const headerRow = worksheet.addRow(['Mô tả dịch vụ', 'Đơn giá', 'Số lượng', 'Thành tiền']);
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF5B9BD5' }
    };
    headerRow.height = 20;

    // Details data
    if (booking.service_booking_details && booking.service_booking_details.length > 0) {
        booking.service_booking_details.forEach((item, index) => {
            const row = worksheet.addRow([
                item.description || 'N/A',
                Number(item.unit_price).toLocaleString('vi-VN') + ' VNĐ',
                item.quantity,
                Number(item.total_price).toLocaleString('vi-VN') + ' VNĐ'
            ]);
            
            // Alternate row colors
            if (index % 2 === 0) {
                row.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FFE7E6E6' }
                };
            }
        });
    } else {
        worksheet.addRow(['Không có chi tiết dịch vụ', '', '', '']);
    }

    worksheet.addRow([]);

    // Price Summary Section
    const priceHeaderRow = worksheet.addRow(['TỔNG KẾT THANH TOÁN']);
    worksheet.mergeCells(`A${priceHeaderRow.number}:B${priceHeaderRow.number}`);
    priceHeaderRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
    priceHeaderRow.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF70AD47' }
    };
    priceHeaderRow.height = 25;

    worksheet.addRow(['Tổng tiền:', Number(booking.total_price).toLocaleString('vi-VN') + ' VNĐ']);
    
    if (booking.discount_amount && booking.discount_amount > 0) {
        const discountRow = worksheet.addRow(['Giảm giá:', Number(booking.discount_amount).toLocaleString('vi-VN') + ' VNĐ']);
        discountRow.getCell(2).font = { color: { argb: 'FFFF0000' } };
    }
    
    const finalRow = worksheet.addRow(['Thành tiền:', Number(booking.final_price).toLocaleString('vi-VN') + ' VNĐ']);
    finalRow.font = { bold: true, size: 14 };
    finalRow.getCell(2).font = { bold: true, size: 14, color: { argb: 'FF00B050' } };
    finalRow.height = 25;

    // Payment Information
    worksheet.addRow([]);
    const paymentHeaderRow = worksheet.addRow(['GHI CHÚ']);
    worksheet.mergeCells(`A${paymentHeaderRow.number}:B${paymentHeaderRow.number}`);
    paymentHeaderRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
    paymentHeaderRow.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF70AD47' }
    };
    
    if (booking.notes) {
        const noteRow = worksheet.addRow(['Ghi chú:', booking.notes]);
        noteRow.getCell(2).alignment = { wrapText: true };
    } else {
        worksheet.addRow(['Không có ghi chú thêm']);
    }

    // Add footer
    worksheet.addRow([]);
    worksheet.addRow([]);
    const footerRow = worksheet.addRow(['', 'Cảm ơn quý khách đã sử dụng dịch vụ của HuyViVu Travel!']);
    worksheet.mergeCells(`A${footerRow.number}:D${footerRow.number}`);
    footerRow.getCell(1).font = { italic: true, size: 11, color: { argb: 'FF808080' } };
    footerRow.getCell(1).alignment = { horizontal: 'center' };

    // Generate buffer
    const buffer = await workbook.xlsx.writeBuffer();
    return buffer;
};
