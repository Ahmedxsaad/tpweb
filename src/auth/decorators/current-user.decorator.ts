import {
  ExecutionContext,
  UnauthorizedException,
  createParamDecorator,
} from '@nestjs/common';
import { Request } from 'express';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';
import { UserEntity } from '../../user/entities/user.entity.js';

// @CurrentUser()     → the logged-in user (request.user, set by JwtStrategy)
// @CurrentUser('id') → only one of its fields, here its id
export const CurrentUser = createParamDecorator(
  (field: keyof UserEntity | undefined, context: ExecutionContext) => {
    const user = context.switchToHttp().getRequest<Request>().user as
      UserEntity | undefined;
    if (!user) {
      // safety net: the route forgot @UseGuards(JwtAuthGuard)
      throw new UnauthorizedException(AUTH_MESSAGES.cannotAccess);
    }
    return field ? user[field] : user;
  },
);
