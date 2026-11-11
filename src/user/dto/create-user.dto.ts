import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 50;
const PASSWORD_MIN_LENGTH = 8;

export class CreateUserDto {
  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(USERNAME_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(USERNAME_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  username: string;

  @IsEmail({}, { message: VALIDATION_MESSAGES.isEmail })
  email: string;

  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(PASSWORD_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  password: string;
}
