const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    url: { type: String, required: true } // YouTube URL or File Path/URL
});

const subjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    videos: [resourceSchema],
    materials: [resourceSchema],
    questionPapers: [resourceSchema]
});

const semesterSchema = new mongoose.Schema({
    semester: {
        type: Number, // 1 to 8
        required: true
    },
    subjects: [subjectSchema]
});

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    // Description removed as per requirement
    price: {
        type: Number,
        default: 0
    },
    image: {
        type: String, // URL/Path to image
        default: ''
    },
    content: [semesterSchema] // Array of semesters
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
