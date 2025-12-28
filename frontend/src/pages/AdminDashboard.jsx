import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [editingId, setEditingId] = useState(null);

    // Form State
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [semesters, setSemesters] = useState([]);

    const token = localStorage.getItem('token');
    const config = { headers: { 'x-auth-token': token } };

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await axios.get('/api/courses');
            setCourses(res.data);
        } catch (err) { console.error(err); }
    };

    const resetForm = () => {
        setEditingId(null);
        setTitle('');
        setPrice(0);
        setImage('');
        setSemesters([]);
    };

    const handleEdit = (course) => {
        setEditingId(course._id);
        setTitle(course.title);
        setPrice(course.price);
        setImage(course.image);
        setSemesters(course.content || []);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this course?')) return;
        try {
            await axios.delete(`/api/courses/${id}`, config);
            fetchCourses();
        } catch (err) { alert('Error deleting course'); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { title, price, image, content: semesters };
        try {
            if (editingId) {
                await axios.patch(`/api/courses/${editingId}`, payload, config);
                alert('Course Updated');
            } else {
                await axios.post('/api/courses', payload, config);
                alert('Course Created');
            }
            resetForm();
            fetchCourses();
        } catch (err) {
            console.error(err);
            alert('Error saving course');
        }
    };

    // --- content helpers ---
    const addSemester = () => {
        setSemesters([...semesters, { semester: semesters.length + 1, subjects: [] }]);
    };
    const removeSemester = (idx) => {
        const newSems = semesters.filter((_, i) => i !== idx);
        // Re-number semesters? optional, but good for consistency
        newSems.forEach((s, i) => s.semester = i + 1);
        setSemesters(newSems);
    };

    const addSubject = (semIndex) => {
        const newSems = [...semesters];
        newSems[semIndex].subjects.push({ name: '', videos: [], materials: [], questionPapers: [] });
        setSemesters(newSems);
    };
    const removeSubject = (semIndex, subIndex) => {
        const newSems = [...semesters];
        newSems[semIndex].subjects.splice(subIndex, 1);
        setSemesters(newSems);
    };
    const updateSubjectName = (semIndex, subIndex, name) => {
        const newSems = [...semesters];
        newSems[semIndex].subjects[subIndex].name = name;
        setSemesters(newSems);
    };

    const addResource = (semIndex, subIndex, type) => {
        const newSems = [...semesters];
        const resource = { title: '', url: '' };
        if (type === 'video') newSems[semIndex].subjects[subIndex].videos.push(resource);
        if (type === 'material') newSems[semIndex].subjects[subIndex].materials.push(resource);
        if (type === 'paper') newSems[semIndex].subjects[subIndex].questionPapers.push(resource);
        setSemesters(newSems);
    };

    const removeResource = (semIndex, subIndex, type, resIndex) => {
        const newSems = [...semesters];
        if (type === 'video') newSems[semIndex].subjects[subIndex].videos.splice(resIndex, 1);
        if (type === 'material') newSems[semIndex].subjects[subIndex].materials.splice(resIndex, 1);
        if (type === 'paper') newSems[semIndex].subjects[subIndex].questionPapers.splice(resIndex, 1);
        setSemesters(newSems);
    };

    const updateResource = (semIndex, subIndex, type, resIndex, field, value) => {
        const newSems = [...semesters];
        let target;
        if (type === 'video') target = newSems[semIndex].subjects[subIndex].videos;
        if (type === 'material') target = newSems[semIndex].subjects[subIndex].materials;
        if (type === 'paper') target = newSems[semIndex].subjects[subIndex].questionPapers;

        target[resIndex][field] = value;
        setSemesters(newSems);
    };

    return (
        <div className="dashboard-container">
            <h1 className="section-title text-gradient">Admin Dashboard</h1>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>{editingId ? 'Edit Course' : 'Create New Course'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Course Title (e.g. B.Tech CSE)</label>
                        <input value={title} onChange={e => setTitle(e.target.value)} required />
                    </div>
                    {/* Discription removed as requested */}
                    <div className="form-group">
                        <label>Price</label>
                        <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Image URL</label>
                        <input value={image} onChange={e => setImage(e.target.value)} />
                    </div>

                    <div className="alert-info">
                        <strong>Note on Video Privacy:</strong> To prevent videos from being searchable on YouTube, set the video privacy to <strong>"Unlisted"</strong> when uploading to YouTube. They will still play here but won't appear in YouTube search results.
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <h4>Course Content</h4>
                        {semesters.map((sem, semIdx) => (
                            <div key={semIdx} style={{ border: '1px solid #ddd', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    <h5 style={{ margin: 0 }}>Semester {sem.semester}</h5>
                                    <button type="button" onClick={() => removeSemester(semIdx)} className="btn-danger btn-responsive-sm">Remove Semester</button>
                                </div>

                                {sem.subjects.map((sub, subIdx) => (
                                    <div key={subIdx} style={{ background: '#f9f9f9', padding: '1rem', marginTop: '0.5rem', borderRadius: '4px' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
                                            <input
                                                placeholder="Subject Name"
                                                value={sub.name}
                                                onChange={e => updateSubjectName(semIdx, subIdx, e.target.value)}
                                                style={{ flex: 1, marginBottom: 0 }}
                                                required
                                            />
                                            <button type="button" onClick={() => removeSubject(semIdx, subIdx)} className="btn-danger btn-responsive-icon" style={{ height: 'fit-content' }}>X</button>
                                        </div>

                                        {/* Resources */}
                                        <div className="grid-responsive-3">
                                            {/* Videos */}
                                            <div>
                                                <h6>Videos</h6>
                                                {sub.videos.map((vid, vIdx) => (
                                                    <div key={vIdx} style={{ marginBottom: '0.5rem', borderLeft: '2px solid blue', paddingLeft: '0.5rem' }}>
                                                        <span style={{ fontSize: '0.8rem', color: '#555' }}>Part {vIdx + 1}</span>
                                                        <input placeholder="Title" value={vid.title} onChange={e => updateResource(semIdx, subIdx, 'video', vIdx, 'title', e.target.value)} style={{ marginBottom: '0.2rem', padding: '4px' }} />
                                                        <input placeholder="YouTube URL" value={vid.url} onChange={e => updateResource(semIdx, subIdx, 'video', vIdx, 'url', e.target.value)} style={{ padding: '4px' }} />
                                                        <button type="button" onClick={() => removeResource(semIdx, subIdx, 'video', vIdx)} style={{ fontSize: '0.7rem', color: 'red' }}>Remove</button>
                                                    </div>
                                                ))}
                                                <button type="button" onClick={() => addResource(semIdx, subIdx, 'video')} className="btn-outline" style={{ fontSize: '0.8rem' }}>+ Add Video</button>
                                            </div>

                                            {/* Materials */}
                                            <div>
                                                <h6>Materials</h6>
                                                {sub.materials.map((mat, mIdx) => (
                                                    <div key={mIdx} style={{ marginBottom: '0.5rem', borderLeft: '2px solid green', paddingLeft: '0.5rem' }}>
                                                        <span style={{ fontSize: '0.8rem', color: '#555' }}>Item {mIdx + 1}</span>
                                                        <input placeholder="Title" value={mat.title} onChange={e => updateResource(semIdx, subIdx, 'material', mIdx, 'title', e.target.value)} style={{ marginBottom: '0.2rem', padding: '4px' }} />
                                                        <input placeholder="File URL" value={mat.url} onChange={e => updateResource(semIdx, subIdx, 'material', mIdx, 'url', e.target.value)} style={{ padding: '4px' }} />
                                                        <button type="button" onClick={() => removeResource(semIdx, subIdx, 'material', mIdx)} style={{ fontSize: '0.7rem', color: 'red' }}>Remove</button>
                                                    </div>
                                                ))}
                                                <button type="button" onClick={() => addResource(semIdx, subIdx, 'material')} className="btn-outline" style={{ fontSize: '0.8rem' }}>+ Add Material</button>
                                            </div>

                                            {/* Question Papers */}
                                            <div>
                                                <h6>Q. Papers</h6>
                                                {sub.questionPapers.map((qp, qIdx) => (
                                                    <div key={qIdx} style={{ marginBottom: '0.5rem', borderLeft: '2px solid orange', paddingLeft: '0.5rem' }}>
                                                        <span style={{ fontSize: '0.8rem', color: '#555' }}>Paper {qIdx + 1}</span>
                                                        <input placeholder="Title/Year" value={qp.title} onChange={e => updateResource(semIdx, subIdx, 'paper', qIdx, 'title', e.target.value)} style={{ marginBottom: '0.2rem', padding: '4px' }} />
                                                        <input placeholder="File URL" value={qp.url} onChange={e => updateResource(semIdx, subIdx, 'paper', qIdx, 'url', e.target.value)} style={{ padding: '4px' }} />
                                                        <button type="button" onClick={() => removeResource(semIdx, subIdx, 'paper', qIdx)} style={{ fontSize: '0.7rem', color: 'red' }}>Remove</button>
                                                    </div>
                                                ))}
                                                <button type="button" onClick={() => addResource(semIdx, subIdx, 'paper')} className="btn-outline" style={{ fontSize: '0.8rem' }}>+ Add Paper</button>
                                            </div>
                                        </div>

                                    </div>
                                ))}
                                <button type="button" onClick={() => addSubject(semIdx)} className="btn-outline" style={{ marginTop: '1rem' }}>+ Add Subject directly to Sem {sem.semester}</button>
                            </div>
                        ))}
                        <button type="button" onClick={addSemester} className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>+ Add Semester</button>
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn-primary bg-gradient" style={{ flex: 1 }}>{editingId ? 'Update Course' : 'Create Course'}</button>
                        {editingId && <button type="button" onClick={resetForm} className="btn-secondary">Cancel Edit</button>}
                    </div>
                </form>
            </div>

            <div className="list-section">
                <h3>Existing Courses</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                    {courses.map(course => (
                        <div key={course._id} className="card" style={{ padding: '1rem' }}>
                            <h4>{course.title}</h4>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                <button onClick={() => handleEdit(course)} className="btn-secondary" style={{ fontSize: '0.9rem' }}>Edit</button>
                                <button onClick={() => handleDelete(course._id)} className="btn-danger" style={{ fontSize: '0.9rem' }}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
