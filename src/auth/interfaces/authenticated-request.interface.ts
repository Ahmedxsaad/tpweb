import type { Request } from 'express';
import type { UserEntity } from '../../user/entities/user.entity.js';

// Passport types req.user as an empty Express.User. After JwtAuthGuard it is
// always the UserEntity returned by JwtStrategy.validate, so we say so once here.
export interface AuthenticatedRequest extends Request {
  user: UserEntity;
}
