import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { Roles } from '../decorators/roles.decorator.js';
import { RolesGuard } from './roles.guard.js';

// A role the enum does not have yet: the guard must handle it without a change.
const MODERATOR = 'moderator' as RoleEnum;

class PlainController {
  open() {}

  @Roles(RoleEnum.ADMIN)
  adminOnly() {}

  @Roles(RoleEnum.ADMIN, MODERATOR)
  adminOrModerator() {}
}

@Roles(RoleEnum.ADMIN)
class AdminClassController {
  inherited() {}

  @Roles(RoleEnum.USER)
  overridden() {}
}

const contextFor = (
  controller: new () => object,
  method: string,
  user?: { role: string },
): ExecutionContext =>
  ({
    getHandler: () =>
      (controller.prototype as Record<string, () => void>)[method],
    getClass: () => controller,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  }) as unknown as ExecutionContext;

describe('RolesGuard', () => {
  const guard = new RolesGuard(new Reflector());

  it('lets everyone in when no role is required', () => {
    expect(
      guard.canActivate(
        contextFor(PlainController, 'open', { role: RoleEnum.USER }),
      ),
    ).toBe(true);
  });

  it('lets in a user whose role is required', () => {
    expect(
      guard.canActivate(
        contextFor(PlainController, 'adminOnly', { role: RoleEnum.ADMIN }),
      ),
    ).toBe(true);
  });

  it('refuses a user whose role is not required with a 403', () => {
    expect(() =>
      guard.canActivate(
        contextFor(PlainController, 'adminOnly', { role: RoleEnum.USER }),
      ),
    ).toThrow(ForbiddenException);
  });

  it('refuses when request.user is missing, e.g. JwtAuthGuard did not run first', () => {
    expect(() =>
      guard.canActivate(contextFor(PlainController, 'adminOnly')),
    ).toThrow(ForbiddenException);
  });

  it('handles a role added tomorrow without any change to the guard', () => {
    expect(
      guard.canActivate(
        contextFor(PlainController, 'adminOrModerator', { role: MODERATOR }),
      ),
    ).toBe(true);
    expect(() =>
      guard.canActivate(
        contextFor(PlainController, 'adminOnly', { role: MODERATOR }),
      ),
    ).toThrow(ForbiddenException);
  });

  it('reads the class metadata when the method has none', () => {
    expect(() =>
      guard.canActivate(
        contextFor(AdminClassController, 'inherited', { role: RoleEnum.USER }),
      ),
    ).toThrow(ForbiddenException);
  });

  it('lets the method metadata override the class metadata', () => {
    expect(
      guard.canActivate(
        contextFor(AdminClassController, 'overridden', {
          role: RoleEnum.USER,
        }),
      ),
    ).toBe(true);
  });
});
