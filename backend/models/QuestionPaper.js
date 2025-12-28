const mongoose = require('mongoose');

const questionPaperSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: true
    },
    exam_type: {
        type: String, // e.g., "Semester 1", "Supply"
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('QuestionPaper', questionPaperSchema);
