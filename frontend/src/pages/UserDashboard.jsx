import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
    const [myCourses, setMyCourses] = useState([]);
    const [user, setUser] = useState(null);

    const token = localStorage.getItem('token');
    const config = { headers: { 'x-auth-token': token } };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Fetch User Details
            const userRes = await axios.get('/api/users/me', config);
            setUser(userRes.data);

            // Fetch Purchased Courses
            const courseRes = await axios.get('/api/users/my-courses', config);
            setMyCourses(courseRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRemoveCourse = async (e, courseId) => {
        e.preventDefault(); // Prevent Link navigation
        if (!window.confirm('Are you sure you want to remove this course from your library?')) return;

        try {
            await axios.post('/api/users/remove-course', { courseId }, config);
            // Refresh list
            const courseRes = await axios.get('/api/users/my-courses', config);
            setMyCourses(courseRes.data);
        } catch (err) {
            alert('Error removing course');
        }
    };

    return (
        <div className="dashboard-container">
            <h1 className="section-title text-gradient">
                Welcome, {user ? user.name : 'Learner'}
            </h1>

            {/* My Courses */}
            <h2 style={{ marginTop: '2rem' }}>My Courses</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
                {myCourses.map((item, index) => {
                    const course = item.courseId;
                    if (!course) return null;
                    return (
                        <Link key={index} to={`/store/${course._id}`} style={{ textDecoration: 'none' }}>
                            <div className="card" style={{ textAlign: 'center', transition: 'transform 0.2s', position: 'relative' }}>
                                <h3>{course.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Purchased</p>

                                <button
                                    onClick={(e) => handleRemoveCourse(e, course._id)}
                                    style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '10px',
                                        background: 'transparent',
                                        color: '#666',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '1rem'
                                    }}
                                    title="Remove from Library"
                                >
                                    &#x2715;
                                </button>
                            </div>
                        </Link>
                    )
                })}
                <div className="card" style={{ textAlign: 'center', borderStyle: 'dashed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <h3><Link to="/store" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>+ Browse Store</Link></h3>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
