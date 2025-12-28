const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    addMaterial,
    addQuestionPaper,
    addVideo,
    getAllMaterials,
    deleteMaterial
} = require('../controllers/adminController');

// All routes are protected and require admin role (handled in auth middleware)
router.post('/materials', auth, addMaterial);
router.get('/materials', auth, getAllMaterials);
router.delete('/materials/:id', auth, deleteMaterial);

router.post('/question-papers', auth, addQuestionPaper);
router.post('/videos', auth, addVideo);

module.exports = router;
