import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
    doctorId: Number,
    doctorName: String,
    education: String,
    speciality: String,
    fee: Number,
    bookingDate: Date
}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
