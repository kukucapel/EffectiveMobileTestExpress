import { Request, Response, NextFunction } from 'express';
import { TokenI, verifyToken } from '../utils/jwt';
import { UserRole } from '../utils/roles';

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ message: 'Не авторизирован' });
  }
  try {
    const decoded = verifyToken(token) as TokenI;
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Неправильный токен' });
  }
};

export const allowRole = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Не авторизирован' });
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      return res.status(403).json({ message: 'Доступ запрещён' });
    }

    next();
  };
};
