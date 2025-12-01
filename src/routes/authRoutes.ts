import { Router } from 'express';
import * as authController from '../controllers/authController';
import { catchAsync } from '../utils/catchAsync';

const router = Router();

router.post('/register', catchAsync(authController.register));
router.post('/login', catchAsync(authController.login));
router.post('/logout', catchAsync(authController.logout));

export default router;
