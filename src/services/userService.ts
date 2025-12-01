import prisma from '../prisma/client';
import { IUser } from '../types/user';
import { httpError } from '../utils/httpError';

export const getUserByIdService = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id: id } });
  if (!user) throw httpError(404, 'Пользователь не найден');

  const { password, ...userWithoutPassword } = user;

  return userWithoutPassword as IUser;
};

export const getUserListService = async () => {
  const userList = await prisma.user.findMany({
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      isActive: true,
    },
  });
  if (!userList || userList.length === 0)
    throw httpError(404, 'Пользователи не найдены');
  return userList;
};

export const switchUserIsActive = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id: id } });
  if (!user) throw httpError(404, 'Пользователь не найден');
  const switchActiveUser = await prisma.user.update({
    where: { id: id },
    data: { isActive: !user.isActive },
  });
  return switchActiveUser.isActive;
};
