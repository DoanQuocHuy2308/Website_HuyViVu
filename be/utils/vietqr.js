/**
 * VietQR API Integration
 * Generate QR code for bank transfer payments
 */

const axios = require('axios');

/**
 * Generate VietQR payment QR code
 * @param {Object} params 
 * @param {string} params.accountNo 
 * @param {string} params.accountName 
 * @param {string} params.bankCode 
 * @param {number} params.amount 
 * @param {string} params.description 
 * @returns {Promise<string>} 
 */
exports.generateQRCode = async ({ accountNo, accountName, bankCode, amount, description }) => {
    try {
        const apiUrl = 'https://img.vietqr.io/image';
        
        const qrUrl = `${apiUrl}/${bankCode}-${accountNo}-print.png?amount=${amount}&addInfo=${encodeURIComponent(description)}&accountName=${encodeURIComponent(accountName)}`;
        
        return qrUrl;
    } catch (error) {
        console.error('VietQR generation error:', error);
        throw new Error('Không thể tạo mã QR thanh toán');
    }
};

/**
 * Get bank information for manual transfer
 * @returns {Object} 
 */
exports.getBankInfo = () => {
    return {
        bankName: 'Ngân hàng TMCP Công Thương Việt Nam',
        bankCode: '970415',
        accountNo: '102873813822',
        accountName: 'CONG TY DU LICH HUY VI VU',
        branch: 'VietinBank'
    };
};
