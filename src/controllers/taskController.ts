import { Request, Response } from 'express';
import { matchedData } from 'express-validator';
import ApiResponse from '../utils/responses/ApiResponse';
import errorHandler from '../utils/responses/errorHandler';
import { isServiceError } from '../utils/serviceResult';
import * as taskService from '../services/taskService';
import type { CreateTaskDto, ListTaskOptions } from '../services/taskService';

export const create = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as CreateTaskDto;
    const result = await taskService.create(req.user.id, req.params.projectId, data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(201).json(new ApiResponse('success', 'Task created successfully', 201, result));
};

export const getAll = async (req: Request, res: Response): Promise<void> => {
    const options = matchedData(req) as ListTaskOptions;
    const result  = await taskService.getAll(req.user.id, req.params.projectId, options);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }

    const { data, pagination } = result;
    res
        .status(200)
        .json(
            new ApiResponse('success', 'Tasks retrieved successfully', 200, data)
                .withPagination(pagination.page, pagination.lastPage, pagination.limit, pagination.total),
        );
};

export const getById = async (req: Request, res: Response): Promise<void> => {
    const result = await taskService.getById(req.user.id, req.params.projectId, req.params.id);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Task retrieved successfully', 200, result));
};

export const update = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as Partial<CreateTaskDto>;
    const result = await taskService.update(req.user.id, req.params.projectId, req.params.id, data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Task updated successfully', 200, result));
};

export const remove = async (req: Request, res: Response): Promise<void> => {
    const result = await taskService.remove(req.user.id, req.params.projectId, req.params.id);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Task deleted successfully', 200, null));
};
