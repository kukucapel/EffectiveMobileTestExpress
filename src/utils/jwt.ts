import * as jwt from 'jsonwebtoken';
import 'dotenv/config';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export interface TokenI {
  id: number;
  email: string;
  role: 'admin' | 'user';
}

//отдача
export const signToken = (
  payload: TokenI,
  expires: jwt.SignOptions['expiresIn'] = '1h'
): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: expires });
};

//проверка
export const verifyToken = (token: string): TokenI | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenI;
  } catch {
    return null;
  }
};
