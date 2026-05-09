import { Link } from 'react-router-dom';
import { FaCalendarPlus, FaUserMd, FaNotesMedical } from 'react-icons/fa';

const HomePage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            {/* Hero Section */}
            <div className="text-center max-w-3xl mb-16">
                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    Modern Healthcare, <span className="text-primary">Simplified.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                    Book appointments, manage medical records, and connect with top-tier doctors all in one secure platform. Experience healthcare management designed for you.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/register" className="btn-primary text-lg px-8 py-3 shadow-lg shadow-blue-500/40 transform hover:-translate-y-1">
                        Get Started as Patient
                    </Link>
                    <Link to="/login" className="btn-secondary bg-white text-gray-800 border hover:bg-gray-50 text-lg px-8 py-3 shadow-md transform hover:-translate-y-1">
                        Doctor Login
                    </Link>
                </div>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mt-10">
                <div className="card text-center hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-primary cursor-pointer">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaCalendarPlus className="text-primary text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
                    <p className="text-gray-600">Schedule appointments with preferred doctors instantly without any hassle.</p>
                </div>

                <div className="card text-center hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-secondary cursor-pointer">
                    <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaNotesMedical className="text-secondary text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Digital Records</h3>
                    <p className="text-gray-600">Access your medical history, prescriptions, and diagnosis reports securely anytime.</p>
                </div>

                <div className="card text-center hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-purple-500 cursor-pointer">
                    <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaUserMd className="text-purple-500 text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Expert Doctors</h3>
                    <p className="text-gray-600">Connect with highly qualified specialists across various medical domains.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
