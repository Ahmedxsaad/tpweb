import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { UserEntity } from '../../user/entities/user.entity.js';
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface.js';

// The controller asks for the connected user, never for req. Only valid on a
// route behind JwtAuthGuard, which is what fills request.user.
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): UserEntity =>
    context.switchToHttp().getRequest<AuthenticatedRequest>().user,
);
