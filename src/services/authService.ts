import prisma from '../prisma/client';
import { signToken } from '../utils/jwt';
import { comparePassword } from '../utils/hash';
import { IRegister } from '../types/auth';
import { hashPassword } from '../utils/hash';
import { httpError } from '../utils/httpError';

//регистрация
export const registerService = async (data: IRegister) => {
  const [existingUserForRole, existingUserEmail] = await Promise.all([
    prisma.user.findFirst(),
    prisma.user.findUnique({ where: { email: data.email } }),
  ]);

  if (existingUserEmail) {
    throw httpError(400, 'Пользователь с таким email уже зарегистрирован');
  }

  const role = existingUserForRole ? 'user' : 'admin';
  const hashed = await hashPassword(data.password);
  const user = await prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      role: role,
      password: hashed,
    },
  });
  return user.id;
};

// логин
export const loginService = async (email: string, password: string) => {
  if (!email || !password) {
    throw httpError(400, 'Введите email и пароль');
  }

  const user = await prisma.user.findFirst({ where: { email: email } });
  if (!user) {
    throw httpError(401, 'Неправильные email или пароль');
  }
  if (!user.isActive) {
    throw httpError(403, 'Пользователь заблокирован');
  }
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw httpError(401, 'Неправильные email или пароль');
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  return token;
};
