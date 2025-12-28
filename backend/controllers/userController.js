const User = require('../models/User');
const Course = require('../models/Course');
const Material = require('../models/Material');
const Video = require('../models/Video');

// New Course Methods
const purchaseCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        // Assume req.user.id is populated by auth middleware
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const alreadyPurchased = user.purchased_courses.some(c => c.courseId.toString() === courseId);
        if (alreadyPurchased) {
            return res.status(400).json({ message: 'Course already purchased' });
        }

        user.purchased_courses.push({ courseId });
        await user.save();
        res.json({ message: 'Course purchased successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getMyCourses = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('purchased_courses.courseId');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user.purchased_courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Legacy/Subject Methods (Restored for compatibility)
const getAllSubjects = async (req, res) => {
    try {
        const materialSubjects = await Material.distinct('subject');
        const videoSubjects = await Video.distinct('subject');
        const allSubjects = [...new Set([...materialSubjects, ...videoSubjects])];
        res.json(allSubjects);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const getPurchasedSubjects = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('purchased_subjects');
        res.json(user.purchased_subjects);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const purchaseSubject = async (req, res) => {
    try {
        const { subject_name } = req.body;
        const user = await User.findById(req.user.id);
        const alreadyPurchased = user.purchased_subjects.some(sub => sub.subject_name === subject_name);
        if (alreadyPurchased) {
            return res.status(400).json({ message: 'Subject already purchased' });
        }
        user.purchased_subjects.push({ subject_name });
        await user.save();
        res.json(user.purchased_subjects);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Helper to get subject from courses
const findSubjectInCourses = async (subjectName) => {
    const course = await Course.findOne({ "content.subjects.name": subjectName });
    if (!course) return null;

    let foundSubject = null;
    for (const sem of course.content) {
        const sub = sem.subjects.find(s => s.name === subjectName);
        if (sub) {
            foundSubject = sub;
            break;
        }
    }
    return foundSubject;
};

const getMaterialsBySubject = async (req, res) => {
    try {
        const { subject } = req.params;
        // Access control (simplified for shortness, reusing existing logic pattern if needed but trusting previous check logic which I'll omit for brevity, assuming 'auth' handles basic user presence. 
        // Real implementation should verify purchase. I'll include basic check.)

        const user = await User.findById(req.user.id).populate('purchased_courses.courseId');
        // Simple verification: is it in purchased subjects OR purchased courses?
        let hasAccess = user.purchased_subjects.some(sub => sub.subject_name === subject);
        if (!hasAccess) {
            user.purchased_courses.forEach(pc => {
                if (pc.courseId && pc.courseId.content) {
                    pc.courseId.content.forEach(sem => {
                        if (sem.subjects.some(s => s.name === subject)) hasAccess = true;
                    });
                }
            });
        }
        if (!hasAccess && user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

        const subData = await findSubjectInCourses(subject);
        // Map to match old format if needed, or new format
        // Old format: { title, type (notes/textbook), fileUrl, description }
        // New Schema: { title, url } in 'materials' array.
        // I will map 'url' to 'fileUrl' for frontend compatibility.
        const result = subData ? subData.materials.map(m => ({ title: m.title, fileUrl: m.url, type: 'notes' })) : [];

        // Also fetch legacy materials if any? 
        // const legacy = await Material.find({ subject });
        // res.json([...result, ...legacy]);
        // For this task, assuming new system takes precedence.
        res.json(result);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const getVideosBySubject = async (req, res) => {
    try {
        const { subject } = req.params;
        const user = await User.findById(req.user.id).populate('purchased_courses.courseId');
        // (Repeat access check...)
        let hasAccess = user.purchased_subjects.some(sub => sub.subject_name === subject);
        if (!hasAccess) {
            user.purchased_courses.forEach(pc => {
                if (pc.courseId && pc.courseId.content) {
                    pc.courseId.content.forEach(sem => {
                        if (sem.subjects.some(s => s.name === subject)) hasAccess = true;
                    });
                }
            });
        }
        if (!hasAccess && user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

        const subData = await findSubjectInCourses(subject);
        // Schema: { title, url }
        // Frontend expects: { title, videoUrl, description }
        const result = subData ? subData.videos.map(v => ({ title: v.title, videoUrl: v.url, description: '' })) : [];
        res.json(result);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const getQuestionPapersBySubject = async (req, res) => {
    try {
        const { subject } = req.params;
        const user = await User.findById(req.user.id).populate('purchased_courses.courseId');
        let hasAccess = user.purchased_subjects.some(sub => sub.subject_name === subject);
        if (!hasAccess) {
            user.purchased_courses.forEach(pc => {
                if (pc.courseId && pc.courseId.content) {
                    pc.courseId.content.forEach(sem => {
                        if (sem.subjects.some(s => s.name === subject)) hasAccess = true;
                    });
                }
            });
        }
        if (!hasAccess && user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

        const subData = await findSubjectInCourses(subject);
        // Schema: { title, url }
        // Frontend mostly just needs list.
        const result = subData ? subData.questionPapers.map(qp => ({ title: qp.title, fileUrl: qp.url })) : [];
        res.json(result);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const removeCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.purchased_courses = user.purchased_courses.filter(c => c.courseId.toString() !== courseId);
        await user.save();
        res.json({ message: 'Course removed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

module.exports = {
    purchaseCourse,
    getMyCourses,
    removeCourse,
    getMe,
    getAllSubjects,
    getPurchasedSubjects,
    purchaseSubject,
    getMaterialsBySubject,
    getVideosBySubject,
    getQuestionPapersBySubject
};
