import { IsRequiredString } from '../../common/validation/is-required-string.decorator.js';

export class LoginDto {
  @IsRequiredString()
  username: string;

  @IsRequiredString()
  password: string;
}
