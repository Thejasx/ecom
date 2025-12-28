import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SubjectView from './pages/SubjectView';
import Store from './pages/Store';
import CourseView from './pages/CourseView';

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/subject/:subjectName" element={<SubjectView />} />
                <Route path="/store" element={<Store />} />
                <Route path="/store/:id" element={<CourseView />} />
            </Routes>
        </>
    );
}

export default App;
