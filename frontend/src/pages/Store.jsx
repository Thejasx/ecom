import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Store = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axios.get('/api/courses');
                setCourses(response.data);
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="dashboard-container">
            <h1 className="section-title text-gradient">Course Store</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {courses.map(course => (
                    <div key={course._id} className="card">
                        {course.image && <img src={course.image} alt={course.title} style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }} />}
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{course.title}</h2>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>${course.price}</span>
                            <Link to={`/store/${course._id}`} className="btn-primary" style={{ textDecoration: 'none' }}>View Details</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Store;
