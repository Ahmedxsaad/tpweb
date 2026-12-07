import { IsEmail, IsEnum, IsOptional, MinLength } from 'class-validator';
import { IsRequiredString } from '../../common/validation/is-required-string.decorator.js';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';
import { RoleEnum } from '../enums/role.enum.js';
import { PASSWORD_MIN_LENGTH } from '../user.constants.js';

export class CreateUserDto {
  @IsRequiredString()
  username: string;

  @IsEmail({}, { message: VALIDATION_MESSAGES.isEmail })
  email: string;

  @IsRequiredString()
  @MinLength(PASSWORD_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  password: string;

  // Optional: 'user' by default (see UserEntity)
  @IsOptional()
  @IsEnum(RoleEnum, { message: VALIDATION_MESSAGES.isEnum })
  role?: RoleEnum;
}
