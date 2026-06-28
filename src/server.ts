import 'dotenv/config';
import { Server } from 'http';
import createApp from './app';
import connectDB from './config/database';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 3000;

let server: Server;

const start = async () => {
    await connectDB();
    const app = createApp();
    server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

const gracefulShutdown = async (signal: string) => {
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);
    server?.close(async () => {
        await mongoose.disconnect();
        console.log('MongoDB disconnected. Process terminated.');
        process.exit(0);
    });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT',  () => gracefulShutdown('SIGINT'));

process.on('unhandledRejection', (reason: unknown) => {
    console.error('Unhandled Rejection:', reason);
    gracefulShutdown('unhandledRejection');
});

process.on('uncaughtException', (error: Error) => {
    console.error('Uncaught Exception:', error);
    gracefulShutdown('uncaughtException');
});

start().catch(console.error);
