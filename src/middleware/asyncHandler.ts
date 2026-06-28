import { Request, Response, NextFunction } from 'express';

type AsyncMiddleware = (req: Request, res: Response, next: NextFunction) => Promise<void>;

const asyncHandler = (fn: AsyncMiddleware) => (
    req: Request,
    res: Response,
    next: NextFunction,
): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
