import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FaCalendarCheck, FaNotesMedical, FaUserMd } from 'react-icons/fa';

const PatientDashboard = () => {
    const { user } = useContext(AuthContext);
    const [appointments, setAppointments] = useState([]);
    const [records, setRecords] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [newAppointment, setNewAppointment] = useState({
        doctorId: '',
        date: '',
        timeSlot: '09:00 AM',
        reason: '',
    });

    const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [apptsRes, recordsRes, docsRes] = await Promise.all([
                axios.get('/api/appointments'),
                axios.get(`/api/records/patient/${user._id}`),
                axios.get('/api/users/doctors')
            ]);
            setAppointments(apptsRes.data);
            setRecords(recordsRes.data);
            setDoctors(docsRes.data);
        } catch (err) {
            toast.error('Failed to load dashboard data');
        }
    };

    const handleBookAppointment = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/appointments', newAppointment);
            toast.success('Appointment booked successfully!');
            fetchDashboardData(); // Refresh list
            setNewAppointment({ doctorId: '', date: '', timeSlot: '09:00 AM', reason: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to book appointment');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Patient Dashboard</h1>
                <p className="text-gray-500">Welcome, {user?.name}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Book Appointment Section */}
                <div className="lg:col-span-1">
                    <div className="card shadow-lg bg-white border-t-4 border-t-primary">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaCalendarCheck className="text-primary" /> Book Appointment
                        </h2>
                        <form onSubmit={handleBookAppointment} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Select Doctor</label>
                                <select
                                    required
                                    className="input-field"
                                    value={newAppointment.doctorId}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, doctorId: e.target.value })}
                                >
                                    <option value="">-- Choose a Doctor --</option>
                                    {doctors.map(doc => (
                                        <option key={doc._id} value={doc._id}>
                                            Dr. {doc.name} - {doc.specialization}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="input-field"
                                    value={newAppointment.date}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Time Slot</label>
                                <select
                                    className="input-field"
                                    value={newAppointment.timeSlot}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, timeSlot: e.target.value })}
                                >
                                    {timeSlots.map(slot => (
                                        <option key={slot} value={slot}>{slot}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Reason for Visit</label>
                                <textarea
                                    required
                                    rows="3"
                                    className="input-field"
                                    placeholder="E.g., Routine checkup, fever..."
                                    value={newAppointment.reason}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, reason: e.target.value })}
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full btn-primary mt-2">Book Now</button>
                        </form>
                    </div>
                </div>

                {/* Info Sections */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Upcoming Appointments */}
                    <div className="card shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaUserMd className="text-blue-500" /> My Appointments
                        </h2>
                        {appointments.length === 0 ? (
                            <p className="text-gray-500 text-sm">No appointments scheduled.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {appointments.map((appt) => (
                                            <tr key={appt._id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    Dr. {appt.doctorId?.name} ({appt.doctorId?.specialization})
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${appt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                            appt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-gray-100 text-gray-800'}`}>
                                                        {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Medical Records */}
                    <div className="card shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaNotesMedical className="text-secondary" /> My Medical Records
                        </h2>
                        {records.length === 0 ? (
                            <p className="text-gray-500 text-sm">No medical records found.</p>
                        ) : (
                            <div className="space-y-4">
                                {records.map(record => (
                                    <div key={record._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-gray-800">Diagnosis: {record.diagnosis}</h4>
                                            <span className="text-xs text-gray-500">{new Date(record.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2"><strong>Doctor:</strong> Dr. {record.doctorId?.name}</p>
                                        <p className="text-sm text-gray-600 mb-2"><strong>Notes:</strong> {record.notes}</p>
                                        {record.prescription && record.prescription.length > 0 && (
                                            <div className="mt-3">
                                                <p className="text-sm font-semibold text-gray-700">Prescriptions:</p>
                                                <ul className="list-disc pl-5 text-sm text-gray-600">
                                                    {record.prescription.map((med, idx) => (
                                                        <li key={idx}>{med.name} - {med.dosage} ({med.duration})</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
