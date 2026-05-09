import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaUsers, FaUserMd, FaCalendarAlt, FaFileMedical, FaUserCheck } from 'react-icons/fa';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0, records: 0 });
    const [doctors, setDoctors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [statsRes, docsRes] = await Promise.all([
                axios.get('/api/admin/stats'),
                axios.get('/api/admin/users?role=doctor')
            ]);
            setStats(statsRes.data);
            setDoctors(docsRes.data);
        } catch (err) {
            toast.error('Failed to load admin data');
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async (id) => {
        try {
            await axios.put(`/api/admin/users/${id}/approve`);
            toast.success('Doctor approved successfully');
            fetchData(); // refresh list
        } catch (err) {
            toast.error('Failed to approve doctor');
        }
    };

    if (isLoading) return <div className="text-center py-20">Loading Dashboard...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500">System Overview</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card flex items-center p-6 border-l-4 border-l-blue-500">
                    <div className="p-3 rounded-full bg-blue-100 text-blue-500 mr-4">
                        <FaUsers size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Patients</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.patients}</p>
                    </div>
                </div>

                <div className="card flex items-center p-6 border-l-4 border-l-purple-500">
                    <div className="p-3 rounded-full bg-purple-100 text-purple-500 mr-4">
                        <FaUserMd size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Doctors</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.doctors}</p>
                    </div>
                </div>

                <div className="card flex items-center p-6 border-l-4 border-l-green-500">
                    <div className="p-3 rounded-full bg-green-100 text-green-500 mr-4">
                        <FaCalendarAlt size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Appointments</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.appointments}</p>
                    </div>
                </div>

                <div className="card flex items-center p-6 border-l-4 border-l-emerald-500">
                    <div className="p-3 rounded-full bg-emerald-100 text-emerald-500 mr-4">
                        <FaFileMedical size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Medical Records</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.records}</p>
                    </div>
                </div>
            </div>

            {/* Doctor Approvals Table */}
            <div className="card shadow-md mt-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FaUserCheck className="text-gray-700" /> Doctor Onboarding & Management
                </h2>

                {doctors.length === 0 ? (
                    <p className="text-gray-500 py-4 text-center">No doctors registered in the system.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Specialization</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">System Status</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {doctors.map((doc) => (
                                    <tr key={doc._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Dr. {doc.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{doc.specialization || 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{doc.email}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {doc.isApproved ? (
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                                    Pending Approval
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                            {!doc.isApproved && (
                                                <button
                                                    onClick={() => handleApprove(doc._id)}
                                                    className="text-white bg-primary hover:bg-blue-700 px-3 py-1.5 rounded-md shadow transition"
                                                >
                                                    Approve
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </div>
    );
};

export default AdminDashboard;
