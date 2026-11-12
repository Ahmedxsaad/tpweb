import { UseGuards, applyDecorators } from '@nestjs/common';
import { RoleEnum } from '../../user/enums/role.enum.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { Roles } from './roles.decorator.js';

// One line instead of three. The guard order matters: JwtAuthGuard fills
// request.user, then RolesGuard reads it.
export const AdminOnly = () =>
  applyDecorators(UseGuards(JwtAuthGuard, RolesGuard), Roles(RoleEnum.ADMIN));
