import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const CourseView = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const token = localStorage.getItem('token');
    const config = { headers: { 'x-auth-token': token } };

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await axios.get(`/api/courses/${id}`);
                setCourse(response.data);
            } catch (error) {
                console.error("Error fetching course:", error);
            }
        };
        fetchCourse();
    }, [id]);

    const handlePurchase = async () => {
        if (!token) return alert("Please login to purchase");
        try {
            await axios.post('/api/users/purchase-course', { courseId: id }, config);
            alert("Course added to your library!");
        } catch (error) {
            alert(error.response?.data?.message || "Error purchasing course");
        }
    };

    if (!course) return <div className="dashboard-container">Loading...</div>;

    return (
        <div className="dashboard-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1 className="section-title text-gradient" style={{ marginBottom: 0 }}>{course.title}</h1>
                <button onClick={handlePurchase} className="btn-primary">Add to Library</button>
            </div>


            {course.image && <img src={course.image} alt={course.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '12px', marginBottom: '2rem' }} />}

            {course.content && course.content.map((semester) => (
                <div key={semester._id} style={{ marginBottom: '2rem' }}>
                    <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Semester {semester.semester}</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                        {semester.subjects.map((subject) => (
                            <Link key={subject._id} to={`/subject/${subject.name}`} style={{ textDecoration: 'none' }}>
                                <div className="card" style={{ textAlign: 'center', fontWeight: 'bold' }}>
                                    {subject.name}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CourseView;
