import {
  ExecutionContext,
  UnauthorizedException,
  createParamDecorator,
} from '@nestjs/common';
import { Request } from 'express';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

// @UserId() in a controller method gives the id of the user making the
// request. A route that uses it needs a user: with none, it answers 401.
export const UserId = createParamDecorator(
  (_data: unknown, context: ExecutionContext): number => {
    const userId = context.switchToHttp().getRequest<Request>().userId;
    if (userId === undefined) {
      throw new UnauthorizedException(AUTH_MESSAGES.cannotAccess);
    }
    return userId;
  },
);
