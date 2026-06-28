import { Request, Response } from 'express';
import { matchedData } from 'express-validator';
import ApiResponse from '../utils/responses/ApiResponse';
import errorHandler from '../utils/responses/errorHandler';
import { isServiceError } from '../utils/serviceResult';
import * as userService from '../services/userService';

export const getAll = async (req: Request, res: Response): Promise<void> => {
    const { page, limit, sortOrder } = matchedData(req);
    const result = await userService.getAll(page, limit, sortOrder);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }

    const { data, pagination } = result;
    res
        .status(200)
        .json(
            new ApiResponse('success', 'Users retrieved successfully', 200, data)
                .withPagination(pagination.page, pagination.lastPage, pagination.limit, pagination.total),
        );
};
