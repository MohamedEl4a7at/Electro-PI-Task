import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import ApiError from '../responses/ApiError';

const showErrorsApi = (req: Request, res: Response, next: NextFunction): void => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const firstMessage = errors.array()[0].msg as string;
        const error        = ApiError.badRequest(firstMessage);
        res.status(error.code).json(error.toResponse());
        return;
    }
    next();
};

export default showErrorsApi;
