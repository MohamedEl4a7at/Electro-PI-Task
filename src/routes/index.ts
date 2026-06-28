import { Router } from 'express';
import authRoute    from './authRoute';
import projectRoute from './projectRoute';
import taskRoute    from './taskRoute';
import userRoute    from './userRoute';

const router = Router();

router.use('/auth',                      authRoute);
router.use('/projects',                  projectRoute);
router.use('/projects/:projectId/tasks', taskRoute);
router.use('/users',                     userRoute);

export default router;
