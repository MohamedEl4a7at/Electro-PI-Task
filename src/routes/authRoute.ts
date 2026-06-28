import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import authValidation from '../utils/validations/authValidation';
import * as authController from '../controllers/authController';

const router = Router();

router.post('/register', authValidation.validateRegister(), asyncHandler(authController.register));
router.post('/login',    authValidation.validateLogin(),    asyncHandler(authController.login));

export default router;
