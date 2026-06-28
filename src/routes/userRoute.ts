import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import requireAuth from '../middleware/requireAuth';
import requireRole from '../middleware/requireRole';
import userValidation from '../utils/validations/userValidation';
import * as userController from '../controllers/userController';

const router = Router();

router.use(requireAuth);
router.use(requireRole('admin'));

router.get('/', userValidation.validateGetAll(), asyncHandler(userController.getAll));

export default router;
