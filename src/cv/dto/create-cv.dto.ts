import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Min,
} from 'class-validator';
import { IsRequiredString } from '../../common/validation/is-required-string.decorator.js';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';

export class CreateCvDto {
  @IsRequiredString()
  name: string;

  @IsRequiredString()
  firstname: string;

  @IsInt({ message: VALIDATION_MESSAGES.isInt })
  @Min(0, { message: VALIDATION_MESSAGES.min })
  age: number;

  @Matches(/^\d{8}$/, { message: VALIDATION_MESSAGES.cin })
  cin: string;

  @IsRequiredString()
  job: string;

  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.isString })
  path?: string;

  // The owner of the CV (an existing user's id)
  @IsInt({ message: VALIDATION_MESSAGES.isInt })
  userId: number;

  // The CV's skills, by id: [1, 3]
  @IsOptional()
  @IsArray({ message: VALIDATION_MESSAGES.isArray })
  @IsInt({ each: true, message: VALIDATION_MESSAGES.isInt })
  skillIds?: number[];
}
