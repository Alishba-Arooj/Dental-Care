
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoURI =
            process.env.MONGODB_URI ||
            'mongodb://127.0.0.1:27017/dentalCareDB';

        await mongoose.connect(mongoURI);

        console.log('MongoDB Database Connected Successfully!');
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
