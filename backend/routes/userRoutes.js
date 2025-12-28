const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    getPurchasedSubjects,
    purchaseSubject,
    getMaterialsBySubject,
    getVideosBySubject,
    getAllSubjects,
    purchaseCourse,
    getMyCourses,
    getQuestionPapersBySubject,
    removeCourse,
    getMe
} = require('../controllers/userController');

router.get('/subjects', auth, getPurchasedSubjects);
router.get('/all-subjects', auth, getAllSubjects);
router.post('/purchase', auth, purchaseSubject);
router.get('/materials/:subject', auth, getMaterialsBySubject);
router.get('/videos/:subject', auth, getVideosBySubject);
router.get('/papers/:subject', auth, getQuestionPapersBySubject);

// New Routes
router.post('/purchase-course', auth, purchaseCourse);
router.get('/my-courses', auth, getMyCourses);
router.post('/remove-course', auth, removeCourse);
router.get('/me', auth, getMe);

module.exports = router;
