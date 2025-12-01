import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../utils/roles';

export const allowSelfOrAdmin = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const isAdmin = req.user.role === UserRole.admin;
    const isSelf = req.user.id === Number(req.params.id);

    if (!isAdmin && !isSelf) {
      return res.status(403).json({ message: 'Доступ запрещён' });
    }

    next();
  };
};
