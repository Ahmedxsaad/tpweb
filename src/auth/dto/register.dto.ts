import { OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from '../../user/dto/create-user.dto.js';

// Same fields and rules as CreateUserDto, without role: someone signing up
// can't make themselves admin. They get the default role 'user'.
export class RegisterDto extends OmitType(CreateUserDto, ['role'] as const) {}
