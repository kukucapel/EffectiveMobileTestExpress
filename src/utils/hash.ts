import bcrypt from 'bcrypt';
import 'dotenv/config';

const SALT_ROUNDS = 10;

//шифрование
export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

//проверка
export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};
