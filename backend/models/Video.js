const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    videoUrl: {
        type: String, // YouTube Embed URL or ID
        required: true
    },
    description: String
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);
