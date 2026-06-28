import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import requireAuth from '../middleware/requireAuth';
import taskValidation from '../utils/validations/taskValidation';
import * as taskController from '../controllers/taskController';

const router = Router({ mergeParams: true });

router.use(requireAuth);

router.post(  '/',    taskValidation.validateCreate(), asyncHandler(taskController.create));
router.get(   '/',    taskValidation.validateGetAll(),  asyncHandler(taskController.getAll));
router.get(   '/:id',                                  asyncHandler(taskController.getById));
router.put(   '/:id', taskValidation.validateUpdate(), asyncHandler(taskController.update));
router.delete('/:id',                                  asyncHandler(taskController.remove));

export default router;
