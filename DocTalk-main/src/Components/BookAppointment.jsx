// components/BookAppointment.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const BookAppointment = ({ onBookingSuccess }) => {
    const [doctorName, setDoctorName] = useState('');
    const [fee, setFee] = useState('');
    const [education, setEducation] = useState('');
    const [speciality, setSpeciality] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!doctorName || !fee) {
            toast.error('Doctor name and fee are required');
            return;
        }

        try {
            const newAppointment = { doctorName, fee, education, speciality };
            const res = await axios.post('http://localhost:5000/api/appointments', newAppointment);

            toast.success('Appointment booked successfully!');
            onBookingSuccess(res.data); // Update parent component state
            setDoctorName('');
            setFee('');
            setEducation('');
            setSpeciality('');
        } catch (err) {
            console.error(err);
            toast.error('Failed to book appointment');
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mb-8">
            <h3 className="text-xl font-semibold mb-4 text-center">Book an Appointment</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Doctor Name"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    className="w-full p-2 border rounded"
                />
                <input
                    type="number"
                    placeholder="Fee"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    className="w-full p-2 border rounded"
                />
                <input
                    type="text"
                    placeholder="Education"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full p-2 border rounded"
                />
                <input
                    type="text"
                    placeholder="Speciality"
                    value={speciality}
                    onChange={(e) => setSpeciality(e.target.value)}
                    className="w-full p-2 border rounded"
                />
                <button
                    type="submit"
                    className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                    Book Appointment
                </button>
            </form>
        </div>
    );
};

export default BookAppointment;
