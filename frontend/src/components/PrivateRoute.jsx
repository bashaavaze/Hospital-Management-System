import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect based on role
        if (user.role === 'admin') return <Navigate to="/admin-dashboard" replace />;
        if (user.role === 'doctor') return <Navigate to="/doctor-dashboard" replace />;
        return <Navigate to="/patient-dashboard" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
