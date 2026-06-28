import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import errorHandler from '../utils/responses/errorHandler';

interface JwtPayload {
    sub : string;
}

const requireAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        errorHandler(res, 'unauthorized', 'Token required');
        return;
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
        const user    = await User.findById(payload.sub);

        if (!user) {
            errorHandler(res, 'unauthorized', 'User not found');
            return;
        }

        req.user = user;
        next();
    } catch {
        errorHandler(res, 'unauthorized', 'Invalid or expired token');
    }
};

export default requireAuth;
