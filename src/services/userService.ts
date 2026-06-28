import { User } from '../models';
import { IUser } from '../models/userModel';
import { ServiceError } from '../utils/serviceResult';

export const getAll = async (
    page      = 1,
    limit     = 10,
    sortOrder = 'desc',
): Promise<{ data: IUser[]; pagination: { page: number; lastPage: number; limit: number; total: number } } | ServiceError> => {
    const safeLimit = Math.min(Math.max(1, limit), 50);
    const safePage  = Math.max(1, page);
    const skip      = (safePage - 1) * safeLimit;
    const sortDir   = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
        User.find().sort({ createdAt: sortDir }).skip(skip).limit(safeLimit),
        User.countDocuments(),
    ]);

    const lastPage = Math.ceil(total / safeLimit) || 1;
    return { data, pagination: { page: safePage, lastPage, limit: safeLimit, total } };
};
