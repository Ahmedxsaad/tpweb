import { UseGuards, applyDecorators } from '@nestjs/common';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from './roles.decorator.js';

// @AdminOnly() = log in first (JwtAuthGuard), then be an admin (RolesGuard).
// The order matters: RolesGuard needs the user that JwtAuthGuard finds.
export const AdminOnly = () =>
  applyDecorators(UseGuards(JwtAuthGuard, RolesGuard), Roles(RoleEnum.ADMIN));
