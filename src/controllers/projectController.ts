import { Request, Response } from 'express';
import { matchedData } from 'express-validator';
import ApiResponse from '../utils/responses/ApiResponse';
import errorHandler from '../utils/responses/errorHandler';
import { isServiceError } from '../utils/serviceResult';
import * as projectService from '../services/projectService';
import type { CreateProjectDto } from '../services/projectService';

export const create = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as CreateProjectDto;
    const result = await projectService.create(req.user.id, data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(201).json(new ApiResponse('success', 'Project created successfully', 201, result));
};

export const getAll = async (req: Request, res: Response): Promise<void> => {
    const { page, limit, sortBy, sortOrder } = matchedData(req);
    const result = await projectService.getAll(req.user.id, page, limit, sortBy, sortOrder);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }

    const { data, pagination } = result;
    res
        .status(200)
        .json(
            new ApiResponse('success', 'Projects retrieved successfully', 200, data)
                .withPagination(pagination.page, pagination.lastPage, pagination.limit, pagination.total),
        );
};

export const getById = async (req: Request, res: Response): Promise<void> => {
    const result = await projectService.getById(req.user.id, req.params.id);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Project retrieved successfully', 200, result));
};

export const update = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as Partial<CreateProjectDto>;
    const result = await projectService.update(req.user.id, req.params.id, data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Project updated successfully', 200, result));
};

export const remove = async (req: Request, res: Response): Promise<void> => {
    const result = await projectService.remove(req.user.id, req.params.id);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Project deleted successfully', 200, null));
};
