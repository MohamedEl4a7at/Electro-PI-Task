import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../models/enums';
import errorHandler from '../utils/responses/errorHandler';

const requireRole = (...roles: UserRole[]) => (
    req: Request,
    res: Response,
    next: NextFunction,
): void => {
    if (!roles.includes(req.user.role as UserRole)) {
        errorHandler(res, 'forbidden', 'Insufficient permissions');
        return;
    }
    next();
};

export default requireRole;
