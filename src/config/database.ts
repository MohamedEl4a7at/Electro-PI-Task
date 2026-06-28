import mongoose from 'mongoose';

mongoose.set('toJSON', {
    transform: (_doc: unknown, ret: Record<string, unknown>) => {
        ret.id = ret._id;
        delete ret._id;
    },
});

const connectDB = async (): Promise<void> => {
    const uri = process.env.MONGODB_URL;
    if (!uri) throw new Error('MONGODB_URL is not defined');

    await mongoose.connect(uri);
    console.log('MongoDB connected');
};

export default connectDB;
