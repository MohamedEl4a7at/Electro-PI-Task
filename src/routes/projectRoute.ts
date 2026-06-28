import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import requireAuth from '../middleware/requireAuth';
import projectValidation from '../utils/validations/projectValidation';
import * as projectController from '../controllers/projectController';

const router = Router();

router.use(requireAuth);

router.post(  '/',    projectValidation.validateCreate(), asyncHandler(projectController.create));
router.get(   '/',    projectValidation.validateGetAll(),  asyncHandler(projectController.getAll));
router.get(   '/:id',                                     asyncHandler(projectController.getById));
router.put(   '/:id', projectValidation.validateUpdate(), asyncHandler(projectController.update));
router.delete('/:id',                                     asyncHandler(projectController.remove));

export default router;
