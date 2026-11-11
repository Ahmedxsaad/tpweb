import {
  ArrayUnique,
  IsArray,
  IsInt,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 60;
const JOB_MIN_LENGTH = 2;
const JOB_MAX_LENGTH = 120;
const PATH_MIN_LENGTH = 1;
const PATH_MAX_LENGTH = 255;
const MIN_AGE = 18;
const MAX_AGE = 100;
const CIN_PATTERN = /^\d{8}$/;

export class CreateCvDto {
  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(NAME_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(NAME_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  name: string;

  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(NAME_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(NAME_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  firstname: string;

  @IsInt({ message: VALIDATION_MESSAGES.isInt })
  @Min(MIN_AGE, { message: VALIDATION_MESSAGES.min })
  @Max(MAX_AGE, { message: VALIDATION_MESSAGES.max })
  age: number;

  @Matches(CIN_PATTERN, { message: VALIDATION_MESSAGES.cin })
  cin: string;

  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(JOB_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(JOB_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  job: string;

  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(PATH_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(PATH_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  path: string;

  @ValidateIf((_dto, value) => value !== undefined)
  @IsArray({ message: VALIDATION_MESSAGES.isArray })
  @IsInt({ each: true, message: VALIDATION_MESSAGES.isInt })
  @ArrayUnique({ message: VALIDATION_MESSAGES.arrayUnique })
  skillIds?: number[];
}
