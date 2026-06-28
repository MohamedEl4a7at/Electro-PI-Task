import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import ApiError from './utils/responses/ApiError';
import routes from './routes';

const createApp = () => {
    const app = express();

    app.use(helmet());
    app.use(cors());
    app.use(morgan('dev'));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use('/api/v1', routes);

    app.use((req: Request, res: Response) => {
        const error = ApiError.notFound(`Route ${req.originalUrl} not found`);
        res.status(error.code).json(error.toResponse());
    });

    app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
        console.error(err);
        const error = ApiError.internal('Something went wrong');
        res.status(error.code).json(error.toResponse());
    });

    return app;
};

export default createApp;
