const express = require('express');
const router = express.Router();
const {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} = require('../controllers/courseController');

// Helper middleware for basic check (expand as needed based on authController)
const requireAuth = (req, res, next) => {
    // Ideally verify token here. For now, we trust the frontend triggers or add true middleware later.
    next();
};

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', requireAuth, createCourse);
router.patch('/:id', requireAuth, updateCourse);
router.delete('/:id', requireAuth, deleteCourse);

module.exports = router;
