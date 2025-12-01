import { Router } from 'express';
import { catchAsync } from '../utils/catchAsync';
import * as userController from '../controllers/userController';
import { protect, allowRole } from '../middlewares/authMiddleware';
import { UserRole } from '../utils/roles';
import { allowSelfOrAdmin } from '../middlewares/allowSelfOrAdmin';
import { checkBan } from '../middlewares/checkBan';

const router = Router();

router.get(
  '/user',
  protect,
  checkBan(),
  allowRole(UserRole.admin),

  catchAsync(userController.getUserList)
);
router.get(
  '/user/:id',
  protect,
  checkBan(),
  allowSelfOrAdmin(),
  catchAsync(userController.getUserById)
);
router.post(
  '/user/:id/active',
  protect,
  checkBan(),
  allowSelfOrAdmin(),
  catchAsync(userController.postSwitchUserIsActive)
);

export default router;
