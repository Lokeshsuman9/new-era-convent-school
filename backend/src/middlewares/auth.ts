import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../config/db';
import { AppError } from './errorHandler';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const protect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let token: string | undefined;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('You are not logged in. Please log in to get access.', 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super-secret-new-era-key-2026') as {
      id: string;
      email: string;
      role: string;
    };

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      include: { role: true },
    });

    if (!user) {
      return next(new AppError('The user belonging to this token no longer exists.', 401));
    }

    if (user.status !== 'ACTIVE') {
      return next(new AppError('Your account has been deactivated.', 403));
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role.name,
    };

    next();
  } catch (error) {
    return next(new AppError('Invalid token. Please log in again.', 401));
  }
};

export const restrictTo = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action.', 403));
    }
    next();
  };
};

export const hasPermission = (permissionName: string) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return next(new AppError('User not authenticated.', 401));
      }

      if (req.user.role === 'SUPER_ADMIN') {
        return next(); // Super admin bypasses all checks
      }

      const userRole = await prisma.role.findFirst({
        where: { name: req.user.role },
        include: {
          permissions: {
            include: { permission: true },
          },
        },
      });

      if (!userRole) {
        return next(new AppError('Role not found.', 403));
      }

      const permissions = userRole.permissions.map(rp => rp.permission.name);
      if (!permissions.includes(permissionName)) {
        return next(new AppError('You do not have the required permission to perform this action.', 403));
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
