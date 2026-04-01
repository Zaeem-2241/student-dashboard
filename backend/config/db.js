import mongoose from 'mongoose';

const constDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected :${conn.connect.host}` );
    } catch (error) {
        console.error(`Error : ${error.message}`);
        process.exit(1);
    }
};



export default constDB;