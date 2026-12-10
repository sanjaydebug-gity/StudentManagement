import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { corsOriginValidator } from './config/cors.js';

const app = express();
app.set('trust proxy', 1);

app.use(cors({ origin: corsOriginValidator, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(cookieParser());
app.use('/api/students', studentRouter);

app.get('/api/student', (req, res) => {
    res.json({ message: 'Student API Route' });
});
app.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: 'backend is running' });
});
app.get('/api/health', (req, res) => {
    res.status(200).json({ success: true, status: 'ok', message: 'backend is running' });
});
app.get('/api/test', (req, res, next) => {
    next(new Error('Internal Server Error(Demo)'));
});
app.use(errorHandler);
export default app;