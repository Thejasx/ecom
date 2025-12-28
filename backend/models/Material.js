const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    description: String,
    fileUrl: {
        type: String, // Determine if using direct link or file upload service
        required: true
    },
    type: {
        type: String,
        enum: ['notes', 'textbook', 'other'],
        default: 'notes'
    }
}, { timestamps: true });

module.exports = mongoose.model('Material', materialSchema);
