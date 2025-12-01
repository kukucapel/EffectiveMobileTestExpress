import { Request, Response } from 'express';
import * as userService from '../services/userService';
import { httpError } from '../utils/httpError';
import { UserRole } from '../utils/roles';

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) throw httpError(400, 'Укажите id');
  const user = await userService.getUserByIdService(id);
  res.status(200).json({ data: user });
};

export const getUserList = async (req: Request, res: Response) => {
  const userList = await userService.getUserListService();
  res.status(200).json({ data: userList });
};

export const postSwitchUserIsActive = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) throw httpError(400, 'Укажите id');
  const switchActiveUser = await userService.switchUserIsActive(id);
  res
    .status(200)
    .json({
      message: switchActiveUser
        ? `Пользователь ${id} активен`
        : `Пользователь ${id} забанен`,
    });
};
