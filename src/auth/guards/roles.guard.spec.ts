import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { UserEntity } from '../../user/entities/user.entity.js';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { Roles } from '../decorators/roles.decorator.js';
import { RolesGuard } from './roles.guard.js';

// Fake routes, labelled the same way as real controller methods.
class FakeController {
  open() {}

  @Roles(RoleEnum.ADMIN)
  adminOnly() {}

  @Roles(RoleEnum.ADMIN, RoleEnum.USER)
  adminOrUser() {}
}

// What Nest hands the guard: a request to `route` made by a user with `role`.
function requestTo(route: () => void, role?: RoleEnum): ExecutionContext {
  const user = role ? ({ role } as UserEntity) : undefined;
  return {
    getHandler: () => route,
    getClass: () => FakeController,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  } as unknown as ExecutionContext;
}

describe('RolesGuard', () => {
  const guard = new RolesGuard(new Reflector());
  const routes = FakeController.prototype;

  it('lets everyone through a route without @Roles', () => {
    expect(guard.canActivate(requestTo(routes.open, RoleEnum.USER))).toBe(true);
  });

  it('lets an admin through an admin route', () => {
    expect(guard.canActivate(requestTo(routes.adminOnly, RoleEnum.ADMIN))).toBe(
      true,
    );
  });

  it('refuses a user on an admin route with a 403', () => {
    expect(() =>
      guard.canActivate(requestTo(routes.adminOnly, RoleEnum.USER)),
    ).toThrow(ForbiddenException);
  });

  it('refuses a request without a logged-in user', () => {
    expect(() => guard.canActivate(requestTo(routes.adminOnly))).toThrow(
      ForbiddenException,
    );
  });

  it('accepts every role listed in @Roles, so a new role needs no change here', () => {
    expect(
      guard.canActivate(requestTo(routes.adminOrUser, RoleEnum.USER)),
    ).toBe(true);
    expect(
      guard.canActivate(requestTo(routes.adminOrUser, RoleEnum.ADMIN)),
    ).toBe(true);
  });
});
