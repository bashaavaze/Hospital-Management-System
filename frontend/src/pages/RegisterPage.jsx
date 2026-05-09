import { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'patient', // 'patient' or 'doctor'
        specialization: '', // for doctors only
    });
    const [isLoading, setIsLoading] = useState(false);

    const { register, user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin-dashboard');
            else if (user.role === 'doctor') navigate('/doctor-dashboard');
            else navigate('/patient-dashboard');
        }
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await register(formData);
            if (res.role === 'doctor') {
                toast.success('Registration successful. Please wait for Admin approval before logging in.');
                navigate('/login');
            } else {
                toast.success('Registration successful!');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to register');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[75vh] py-8">
            <div className="card w-full max-w-lg shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900">Create an Account</h2>
                    <p className="text-gray-500 mt-2">Join MedCare Plus today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">I am a</label>
                        <div className="flex space-x-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="patient"
                                    checked={formData.role === 'patient'}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary focus:ring-primary"
                                />
                                <span className="text-gray-700 font-medium">Patient</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="doctor"
                                    checked={formData.role === 'doctor'}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary focus:ring-primary"
                                />
                                <span className="text-gray-700 font-medium">Doctor</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            className="input-field"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="input-field"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                className="input-field"
                                placeholder="+1 234 567 890"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            minLength="6"
                            className="input-field"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    {formData.role === 'doctor' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                            <input
                                type="text"
                                name="specialization"
                                required={formData.role === 'doctor'}
                                className="input-field"
                                placeholder="e.g. Cardiologist, Dermatologist"
                                value={formData.specialization}
                                onChange={handleChange}
                            />
                            <p className="text-xs text-amber-600 mt-2">
                                * Doctor accounts require administrator approval before logging in.
                            </p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-primary py-3 text-lg mt-6"
                    >
                        {isLoading ? 'Registering...' : 'Create Account'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-primary hover:text-blue-500 transition-colors">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
