import { PickType } from '@nestjs/mapped-types';
import { CreateUserDto } from '../../user/dto/create-user.dto.js';

// Fields picked by name, so a role added to CreateUserDto later never becomes self-assignable.
export class RegisterDto extends PickType(CreateUserDto, [
  'username',
  'email',
  'password',
] as const) {}
