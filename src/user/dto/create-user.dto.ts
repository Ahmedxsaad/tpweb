import { IsEmail } from 'class-validator';
import { IsRequiredString } from '../../common/validation/is-required-string.decorator.js';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

export class CreateUserDto {
  @IsRequiredString()
  username: string;

  @IsEmail({}, { message: VALIDATION_MESSAGES.isEmail })
  email: string;

  @IsRequiredString()
  password: string;
}
