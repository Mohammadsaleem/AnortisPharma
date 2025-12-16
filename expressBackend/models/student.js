import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        required: true,
        trim: true,
    }
},{ collection: 'student' });

const StudentModel = mongoose.model('student', studentSchema);
export default StudentModel;
