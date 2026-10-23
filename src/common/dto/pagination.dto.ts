import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { VALIDATION_MESSAGES } from '../validation/validation-messages.js';





export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: VALIDATION_MESSAGES.isInt })
  @Min(1, { message: VALIDATION_MESSAGES.min })

  page: number = DEFAULT_PAGE;
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: VALIDATION_MESSAGES.isInt })
  @Min(1, { message: VALIDATION_MESSAGES.min })
  @Max(MAX_LIMIT, { message: VALIDATION_MESSAGES.max })
  limit: number = DEFAULT_LIMIT;

}
