import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />

                        {/* Protected Routes */}
                        <Route element={<PrivateRoute allowedRoles={['patient']} />}>
                            <Route path="/patient-dashboard" element={<PatientDashboard />} />
                        </Route>

                        <Route element={<PrivateRoute allowedRoles={['doctor']} />}>
                            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
                        </Route>

                        <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                            <Route path="/admin-dashboard" element={<AdminDashboard />} />
                        </Route>
                    </Routes>
                </main>
            </div>
            <ToastContainer position="bottom-right" />
        </Router>
    );
}

export default App;
