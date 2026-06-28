import { body, query } from 'express-validator';
import { RequestHandler } from 'express';
import showErrorsApi from './showErrorsApi';
import { TASK_STATUS, TASK_PRIORITY } from '../../models/enums';

const withMiddleware = (validations: RequestHandler[]): RequestHandler[] =>
    [...validations, showErrorsApi];

const dueDateValidation = body('dueDate')
    .optional()
    .isISO8601().withMessage('Due date must be a valid ISO 8601 date')
    .bail()
    .custom((value: string) => {
        if (new Date(value) <= new Date()) throw new Error('Due date must be in the future');
        return true;
    });

const taskValidation = {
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
                .isIn(TASK_STATUS).withMessage(`Status must be one of: ${TASK_STATUS.join(', ')}`),

            body('priority')
                .optional()
                .isIn(TASK_PRIORITY).withMessage(`Priority must be one of: ${TASK_PRIORITY.join(', ')}`),

            dueDateValidation,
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
                .isIn(TASK_STATUS).withMessage(`Status must be one of: ${TASK_STATUS.join(', ')}`),

            body('priority')
                .optional()
                .isIn(TASK_PRIORITY).withMessage(`Priority must be one of: ${TASK_PRIORITY.join(', ')}`),

            dueDateValidation,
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

            query('status')
                .optional()
                .isIn(TASK_STATUS).withMessage(`Status must be one of: ${TASK_STATUS.join(', ')}`),

            query('priority')
                .optional()
                .isIn(TASK_PRIORITY).withMessage(`Priority must be one of: ${TASK_PRIORITY.join(', ')}`),

            query('sortBy')
                .optional()
                .isIn(['createdAt', 'updatedAt', 'title', 'status', 'priority', 'dueDate']).withMessage('sortBy must be one of: createdAt, updatedAt, title, status, priority, dueDate'),

            query('sortOrder')
                .optional()
                .isIn(['asc', 'desc']).withMessage('sortOrder must be asc or desc'),
        ]);
    },
};

export default taskValidation;
