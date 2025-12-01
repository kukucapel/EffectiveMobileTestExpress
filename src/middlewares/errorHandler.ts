import { Request, Response, NextFunction } from 'express';

interface CustomError {
  status?: number;
  message?: string;
  [key: string]: any;
}

export const errorHandler = (
  error: Error | CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(error);
  const statusCode = (error as CustomError).status || 500;
  const message = (error as CustomError).message || 'Internal Server Error';

  res.status(statusCode).json({
    message,
  });
};
