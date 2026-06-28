import { body, query } from 'express-validator';
import { RequestHandler } from 'express';
import showErrorsApi from './showErrorsApi';
import { PROJECT_STATUS } from '../../models/enums';

const withMiddleware = (validations: RequestHandler[]): RequestHandler[] =>
    [...validations, showErrorsApi];

const projectValidation = {
    validateCreate() {
        return withMiddleware([
            body('title')
                .notEmpty().withMessage('Title is required')
                .bail()
                .isString().withMessage('Title must be a string'),

            body('description')
                .notEmpty().withMessage('Description is required')
                .bail()
                .isString().withMessage('Description must be a string'),

            body('status')
                .optional()
                .isIn(PROJECT_STATUS).withMessage(`Status must be one of: ${PROJECT_STATUS.join(', ')}`),
        ]);
    },

    validateUpdate() {
        return withMiddleware([
            body('title')
                .optional()
                .isString().withMessage('Title must be a string'),

            body('description')
                .optional()
                .isString().withMessage('Description must be a string'),

            body('status')
                .optional()
                .isIn(PROJECT_STATUS).withMessage(`Status must be one of: ${PROJECT_STATUS.join(', ')}`),
        ]);
    },

    validateGetAll() {
        return withMiddleware([
            query('page')
                .optional()
                .isInt({ min: 1 }).withMessage('Page must be a positive integer')
                .toInt(),

            query('limit')
                .optional()
                .isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50')
                .toInt(),

            query('sortBy')
                .optional()
                .isIn(['createdAt', 'updatedAt', 'title', 'status']).withMessage('sortBy must be one of: createdAt, updatedAt, title, status'),

            query('sortOrder')
                .optional()
                .isIn(['asc', 'desc']).withMessage('sortOrder must be asc or desc'),
        ]);
    },
};

export default projectValidation;
