import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const connectDB = await mongoose.connect(`${process.env.MONGODB_URL}/${process.env.DB_NAME}`);
        console.log(`MongoDB connected !!');`);
    } catch (err) {
        console.log('mongoDB connection failed !!');
        console.log(err);
        process.exit(1);
    }
}

export default connectDB;