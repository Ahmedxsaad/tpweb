import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';
import { UserEntity } from '../../user/entities/user.entity.js';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';

// Lets a request through only if the user's role is in the route's @Roles(...).
// It never names a role itself: a new role only needs a line in RoleEnum and
// an @Roles(...) on the routes it opens. Use it after JwtAuthGuard, which
// puts the user in request.user.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // The @Roles(...) of the method, or else the one of the controller
    const allowedRoles = this.reflector.getAllAndOverride<
      RoleEnum[] | undefined
    >(ROLES_KEY, [context.getHandler(), context.getClass()]);

    if (!allowedRoles) {
      return true; // no @Roles(...) on this route: nothing to check
    }

    const user = context.switchToHttp().getRequest<Request>().user as
      UserEntity | undefined;
    if (!user || !allowedRoles.includes(user.role)) {
      throw new ForbiddenException(AUTH_MESSAGES.forbiddenRole); // 403
    }
    return true;
  }
}
