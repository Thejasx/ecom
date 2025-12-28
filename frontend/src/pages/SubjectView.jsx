import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const SubjectView = () => {
    const { subjectName } = useParams();
    const [materials, setMaterials] = useState([]);
    const [videos, setVideos] = useState([]);
    const [papers, setPapers] = useState([]);
    const [activeTab, setActiveTab] = useState('materials');

    const token = localStorage.getItem('token');
    const config = { headers: { 'x-auth-token': token } };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const matRes = await axios.get(`/api/users/materials/${subjectName}`, config);
                setMaterials(matRes.data);

                const vidRes = await axios.get(`/api/users/videos/${subjectName}`, config);
                setVideos(vidRes.data);

                const paperRes = await axios.get(`/api/users/papers/${subjectName}`, config);
                setPapers(paperRes.data);
            } catch (err) {
                console.error(err);
                alert('Error fetching content. You may not have access or the subject does not exist.');
            }
        };
        fetchData();
    }, [subjectName]);

    const TabButton = ({ name, label }) => (
        <button
            onClick={() => setActiveTab(name)}
            className={`tab-btn ${activeTab === name ? 'active' : ''}`}
        >
            {label}
        </button>
    );

    const getVideoSrc = (url) => {
        if (!url) return '';
        let videoId = '';

        try {
            if (url.includes('embed/')) {
                videoId = url.split('embed/')[1].split('?')[0];
            } else if (url.includes('v=')) {
                videoId = url.split('v=')[1].split('&')[0];
            } else if (url.includes('youtu.be/')) {
                videoId = url.split('youtu.be/')[1].split('?')[0];
            } else {
                videoId = url; // Assume it's just the ID
            }
        } catch (e) {
            console.error('Error parsing video URL:', url);
            return '';
        }

        return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&disablekb=1`;
    };

    return (
        <div className="dashboard-container">
            <h1 className="section-title text-gradient">{subjectName}</h1>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', overflowX: 'auto' }}>
                <TabButton name="materials" label="Study Materials" />
                <TabButton name="videos" label="Videos" />
                <TabButton name="papers" label="Question Papers" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>

                {activeTab === 'materials' && (
                    <>
                        {materials.length === 0 && <p>No materials found.</p>}
                        {materials.map((item, index) => (
                            <div key={index} className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                    <h3 style={{ marginTop: 0 }}>Item {index + 1}: {item.title}</h3>
                                    <span style={{ fontSize: '0.8rem', background: 'var(--btn-bg)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Note</span>
                                </div>
                                <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="link-primary">View Material</a>
                            </div>
                        ))}
                    </>
                )}

                {activeTab === 'videos' && (
                    <>
                        {videos.length === 0 && <p>No videos found.</p>}
                        {videos.map((item, index) => (
                            <div key={index} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                                    <iframe
                                        src={getVideoSrc(item.videoUrl)}
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '12px' }}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        title={item.title}
                                    ></iframe>
                                </div>
                                <div style={{ padding: '1rem' }}>
                                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Part {index + 1}: {item.title}</h3>
                                </div>
                            </div>
                        ))}
                    </>
                )}

                {activeTab === 'papers' && (
                    <>
                        {papers.length === 0 && <p>No question papers found.</p>}
                        {papers.map((item, index) => (
                            <div key={index} className="card">
                                <h3 style={{ marginTop: 0 }}>Paper {index + 1}: {item.title}</h3>
                                <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="link-primary">View Paper</a>
                            </div>
                        ))}
                    </>
                )}

            </div>
        </div>
    );
};

export default SubjectView;
