import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '../../user/enums/role.enum.js';

export const ROLES_KEY = 'roles';

// @Roles(RoleEnum.ADMIN) sticks a label "roles = ['admin']" on a route
// (or a whole controller). RolesGuard reads that label.
// Several roles are allowed: @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
export const Roles = (...roles: RoleEnum[]) => SetMetadata(ROLES_KEY, roles);
