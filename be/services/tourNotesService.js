const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { tour_notes } = initModels(sequelize);
const crypto = require("crypto");

exports.getNotesByTourId = async (tourId) => {
    return await tour_notes.findAll({
        where: { tour_id: tourId }
    });
};

exports.createNote = async (tourId, data) => {
    data.id = crypto.randomUUID();
    data.tour_id = tourId;
    return await tour_notes.create(data);
};

exports.updateNote = async (id, data) => {
    const note = await tour_notes.findByPk(id);
    if (!note) return null;
    return await note.update(data);
};

exports.deleteNote = async (id) => {
    const note = await tour_notes.findByPk(id);
    if (!note) return false;
    await note.destroy();
    return true;
};

exports.deleteAllNotesByTourId = async (tourId) => {
    await tour_notes.destroy({
        where: { tour_id: tourId }
    });
    return true;
};
