import { NextFunction, Request, Response } from 'express';
import prisma from '../prisma/client';

export const checkBan = () => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const isActive = await prisma.user.findFirst({
      where: { id: req.user?.id },
      select: { isActive: true },
    });

    if (!isActive?.isActive) {
      res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
      });

      return res.status(403).json({ message: 'Пользователь заблокирован' });
    }
    next();
  };
};
