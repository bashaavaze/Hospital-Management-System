import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FaUserInjured, FaCheckCircle, FaTimesCircle, FaNotesMedical } from 'react-icons/fa';

const DoctorDashboard = () => {
    const { user } = useContext(AuthContext);
    const [appointments, setAppointments] = useState([]);

    // Modal states for adding medical record
    const [showModal, setShowModal] = useState(false);
    const [selectedAppt, setSelectedAppt] = useState(null);
    const [recordData, setRecordData] = useState({
        diagnosis: '',
        notes: '',
        prescriptionName: '',
        prescriptionDosage: '',
        prescriptionDuration: ''
    });

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('/api/appointments');
            setAppointments(res.data);
        } catch (err) {
            toast.error('Failed to load appointments');
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await axios.put(`/api/appointments/${id}/status`, { status });
            toast.success(`Appointment ${status} successfully`);
            fetchAppointments();
        } catch (err) {
            toast.error('Failed to update status');
        }
    };

    const handleAddRecord = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                patientId: selectedAppt.patientId._id,
                appointmentId: selectedAppt._id,
                diagnosis: recordData.diagnosis,
                notes: recordData.notes,
                prescription: recordData.prescriptionName ? [{
                    name: recordData.prescriptionName,
                    dosage: recordData.prescriptionDosage,
                    duration: recordData.prescriptionDuration
                }] : []
            };

            await axios.post('/api/records', payload);
            toast.success('Medical record added successfully');

            // Auto complete the appointment
            await handleUpdateStatus(selectedAppt._id, 'completed');

            setShowModal(false);
            setRecordData({ diagnosis: '', notes: '', prescriptionName: '', prescriptionDosage: '', prescriptionDuration: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to add record');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
                <p className="text-gray-500">Dr. {user?.name} - {user?.specialization}</p>
            </div>

            <div className="card shadow-lg border-t-4 border-t-purple-500">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FaUserInjured className="text-purple-500" /> Assigned Appointments
                </h2>

                {appointments.length === 0 ? (
                    <p className="text-gray-500 text-sm">No appointments assigned yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {appointments.map((appt) => (
                                    <tr key={appt._id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {appt.patientId?.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                                            {appt.reason}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${appt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                    appt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        appt.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                                            'bg-red-100 text-red-800'}`}>
                                                {appt.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                            {appt.status === 'pending' && (
                                                <>
                                                    <button onClick={() => handleUpdateStatus(appt._id, 'confirmed')} className="text-green-600 hover:text-green-900" title="Confirm">
                                                        <FaCheckCircle size={20} />
                                                    </button>
                                                    <button onClick={() => handleUpdateStatus(appt._id, 'cancelled')} className="text-red-600 hover:text-red-900" title="Cancel">
                                                        <FaTimesCircle size={20} />
                                                    </button>
                                                </>
                                            )}
                                            {appt.status === 'confirmed' && (
                                                <button
                                                    onClick={() => { setSelectedAppt(appt); setShowModal(true); }}
                                                    className="bg-purple-100 text-purple-700 hover:bg-purple-200 px-3 py-1 rounded-md text-xs transition inline-flex items-center gap-1 border border-purple-200"
                                                >
                                                    <FaNotesMedical /> Complete & Add Record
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

            {/* Add Record Modal */}
            {showModal && selectedAppt && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full p-6 animate-fade-in-up">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Add Medical Record</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                        </div>

                        <form onSubmit={handleAddRecord} className="space-y-4">
                            <div className="bg-gray-50 p-3 rounded-md border text-sm mb-4">
                                <strong>Patient:</strong> {selectedAppt.patientId.name} <br />
                                <strong>Reason:</strong> {selectedAppt.reason}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Diagnosis</label>
                                <input type="text" required className="input-field" value={recordData.diagnosis} onChange={(e) => setRecordData({ ...recordData, diagnosis: e.target.value })} />
                            </div>

                            <div className="grid grid-cols-3 gap-2 border p-3 rounded-md">
                                <p className="col-span-3 text-sm font-semibold text-gray-700">Prescription (Optional)</p>
                                <div className="col-span-1">
                                    <label className="block text-xs text-gray-500 mb-1">Medicine Name</label>
                                    <input type="text" className="input-field text-sm p-1" value={recordData.prescriptionName} onChange={(e) => setRecordData({ ...recordData, prescriptionName: e.target.value })} />
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-xs text-gray-500 mb-1">Dosage</label>
                                    <input type="text" className="input-field text-sm p-1" placeholder="e.g. 1-0-1" value={recordData.prescriptionDosage} onChange={(e) => setRecordData({ ...recordData, prescriptionDosage: e.target.value })} />
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-xs text-gray-500 mb-1">Duration</label>
                                    <input type="text" className="input-field text-sm p-1" placeholder="e.g. 5 days" value={recordData.prescriptionDuration} onChange={(e) => setRecordData({ ...recordData, prescriptionDuration: e.target.value })} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Clinical Notes</label>
                                <textarea rows="3" className="input-field" value={recordData.notes} onChange={(e) => setRecordData({ ...recordData, notes: e.target.value })}></textarea>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md hover:bg-gray-100">Cancel</button>
                                <button type="submit" className="btn-primary">Save Record</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DoctorDashboard;
