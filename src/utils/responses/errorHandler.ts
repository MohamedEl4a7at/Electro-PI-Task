import { Response } from 'express';
import ApiError from './ApiError';

const errorHandler = (res: Response, statusKey: string, message: string): void => {
    const error = new ApiError(statusKey, message);

    if (process.env.NODE_ENV === 'development') {
        console.error({
            success   : false,
            key       : error.key,
            message   : error.message,
            code      : error.code,
            timestamp : new Date().toISOString(),
        });
    }

    res.status(error.code).json(error.toResponse());
};

export default errorHandler;
