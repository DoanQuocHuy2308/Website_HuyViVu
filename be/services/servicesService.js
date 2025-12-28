const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { services, service_images, service_type, suppliers } = initModels(sequelize);
const crypto = require("crypto");
const { deleteFile } = require("../middleware/upload");

/**
 * Get all services with type, supplier, and images
 */
exports.getAllServices = async () => {
    return await services.findAll({
        include: [
            { model: service_type, as: 'service_type' },
            { model: suppliers, as: 'supplier' },
            { model: service_images, as: 'service_images' }
        ],
        order: [['name', 'ASC']]
    });
};

/**
 * Get service by ID with details
 */
exports.getServiceById = async (id) => {
    return await services.findByPk(id, {
        include: [
            { model: service_type, as: 'service_type' },
            { model: suppliers, as: 'supplier' },
            { model: service_images, as: 'service_images' }
        ]
    });
};

/**
 * Create new service with images
 */
exports.createService = async (data, files = []) => {
    const transaction = await sequelize.transaction();
    try {
        data.id = crypto.randomUUID();
        const newService = await services.create(data, { transaction });

        // Handle images
        if (files && files.length > 0) {
            const imageRecords = files.map(file => ({
                id: crypto.randomUUID(),
                service_id: newService.id,
                image_url: `/images/${file.filename}`
            }));
            await service_images.bulkCreate(imageRecords, { transaction });
        }

        await transaction.commit();
        return await this.getServiceById(newService.id);
    } catch (error) {
        await transaction.rollback();
        // Clean up files if transaction fails
        if (files && files.length > 0) {
            files.forEach(file => deleteFile(file.filename));
        }
        throw error;
    }
};

/**
 * Update service
 */
exports.updateService = async (id, data, newFiles = []) => {
    const transaction = await sequelize.transaction();
    try {
        const service = await services.findByPk(id);
        if (!service) {
            if (newFiles && newFiles.length > 0) {
                newFiles.forEach(file => deleteFile(file.filename));
            }
            return null;
        }

        await service.update(data, { transaction });

        // Add new images if any
        if (newFiles && newFiles.length > 0) {
            const imageRecords = newFiles.map(file => ({
                id: crypto.randomUUID(),
                service_id: id,
                image_url: `/images/${file.filename}`
            }));
            await service_images.bulkCreate(imageRecords, { transaction });
        }

        await transaction.commit();
        return await this.getServiceById(id);
    } catch (error) {
        await transaction.rollback();
        if (newFiles && newFiles.length > 0) {
            newFiles.forEach(file => deleteFile(file.filename));
        }
        throw error;
    }
};

/**
 * Delete service and its images
 */
exports.deleteService = async (id) => {
    const transaction = await sequelize.transaction();
    try {
        const service = await services.findByPk(id, {
            include: [{ model: service_images, as: 'service_images' }]
        });
        
        if (!service) return null;

        const images = service.service_images;
        await service_images.destroy({
            where: { service_id: id },
            transaction
        });

        await service.destroy({ transaction });

        await transaction.commit();
        if (images && images.length > 0) {
            images.forEach(img => {
                if (img.image_url) deleteFile(img.image_url);
            });
        }

        return true;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

