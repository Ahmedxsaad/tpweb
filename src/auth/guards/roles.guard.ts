import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface.js';

// Never names a role: it compares the user's role with what @Roles() declared.
// A new role is added to RoleEnum and used in @Roles(...), this file stays as is.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Handler first, then class: a method-level @Roles overrides the class one.
    const required = this.reflector.getAllAndOverride<RoleEnum[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required?.length) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
    // user is undefined when JwtAuthGuard did not run before this guard.
    if (!user || !required.includes(user.role)) {
      throw new ForbiddenException(AUTH_MESSAGES.insufficientRole);
    }
    return true;
  }
}
