import mongoose from 'mongoose';

const connectDB = async (uri) => {
    const DbOption ={
        Dbname:'Auth',
    }
    try {
        await mongoose.connect(uri, DbOption);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1); // Exit process with failure
    }
};


export default connectDB;