import { body } from 'express-validator';
import { RequestHandler } from 'express';
import showErrorsApi from './showErrorsApi';

const withMiddleware = (validations: RequestHandler[]): RequestHandler[] =>
    [...validations, showErrorsApi];

const authValidation = {
    validateRegister() {
        return withMiddleware([
            body('name')
                .notEmpty().withMessage('Name is required')
                .bail()
                .isString().withMessage('Name must be a string'),

            body('email')
                .notEmpty().withMessage('Email is required')
                .bail()
                .isEmail().withMessage('Invalid email address'),

            body('password')
                .notEmpty().withMessage('Password is required')
                .bail()
                .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        ]);
    },

    validateLogin() {
        return withMiddleware([
            body('email')
                .notEmpty().withMessage('Email is required')
                .bail()
                .isEmail().withMessage('Invalid email address'),

            body('password')
                .notEmpty().withMessage('Password is required'),
        ]);
    },
};

export default authValidation;
