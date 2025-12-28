const Material = require('../models/Material');
const QuestionPaper = require('../models/QuestionPaper');
const Video = require('../models/Video');

// Add Material
exports.addMaterial = async (req, res) => {
    try {
        const newMaterial = new Material(req.body);
        const material = await newMaterial.save();
        res.json(material);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Add Question Paper
exports.addQuestionPaper = async (req, res) => {
    try {
        const newPaper = new QuestionPaper(req.body);
        const paper = await newPaper.save();
        res.json(paper);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Add Video
exports.addVideo = async (req, res) => {
    try {
        const newVideo = new Video(req.body);
        const video = await newVideo.save();
        res.json(video);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get All Materials (Admin View)
exports.getAllMaterials = async (req, res) => {
    try {
        const materials = await Material.find().sort({ createdAt: -1 });
        res.json(materials);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete Material
exports.deleteMaterial = async (req, res) => {
    try {
        await Material.findByIdAndDelete(req.params.id);
        res.json({ message: 'Material Removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
