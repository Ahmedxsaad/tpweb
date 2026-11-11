import { IsNotEmpty, IsString } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

export class LoginDto {
  @IsNotEmpty({ message: VALIDATION_MESSAGES.required })
  @IsString({ message: VALIDATION_MESSAGES.isString })
  username: string;

  @IsNotEmpty({ message: VALIDATION_MESSAGES.required })
  @IsString({ message: VALIDATION_MESSAGES.isString })
  password: string;
}
