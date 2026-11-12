import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '../../user/enums/role.enum.js';

export const ROLES_KEY = 'roles';

// Only stores the allowed roles on the route or the class: RolesGuard reads them.
export const Roles = (...roles: RoleEnum[]) => SetMetadata(ROLES_KEY, roles);
