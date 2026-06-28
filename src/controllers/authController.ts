import { Request, Response } from 'express';
import { matchedData } from 'express-validator';
import ApiResponse from '../utils/responses/ApiResponse';
import errorHandler from '../utils/responses/errorHandler';
import { isServiceError } from '../utils/serviceResult';
import * as authService from '../services/authService';
import type { RegisterDto, LoginDto } from '../services/authService';

export const register = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as RegisterDto;
    const result = await authService.register(data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(201).json(new ApiResponse('success', 'Registered successfully', 201, result));
};

export const login = async (req: Request, res: Response): Promise<void> => {
    const data   = matchedData(req) as LoginDto;
    const result = await authService.login(data);
    if (isServiceError(result)) { errorHandler(res, result.error, result.key); return; }
    res.status(200).json(new ApiResponse('success', 'Login successful', 200, result));
};
