import { applyDecorators } from '@nestjs/common';
import { IsNotEmpty, IsString } from 'class-validator';
import { VALIDATION_MESSAGES } from './validation-messages.js';

// @IsRequiredString() = @IsNotEmpty() + @IsString(), with our messages.
// Written once here instead of repeating the pair in every DTO.
export const IsRequiredString = () =>
  applyDecorators(
    IsNotEmpty({ message: VALIDATION_MESSAGES.required }),
    IsString({ message: VALIDATION_MESSAGES.isString }),
  );
