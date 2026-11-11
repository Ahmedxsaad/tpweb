import { IsString, MaxLength, MinLength } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

const DESIGNATION_MIN_LENGTH = 1;
const DESIGNATION_MAX_LENGTH = 80;

export class CreateSkillDto {
  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(DESIGNATION_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(DESIGNATION_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  designation: string;
}
