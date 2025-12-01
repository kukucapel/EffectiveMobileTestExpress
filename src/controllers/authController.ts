import { Request, Response } from 'express';
import * as authService from '../services/authService';

//регистрация
export const register = async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body;

  const user = await authService.registerService({
    fullName: fullName,
    email: email,
    password: password,
  });

  res.status(201).json({ createdId: user });
};

//логин
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const token = await authService.loginService(email, password);
  res.cookie('token', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({ message: 'Успешный вход' });
};

//выход
export const logout = async (req: Request, res: Response) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: 'Успешный выход' });
};
