import { PartialType } from '@nestjs/mapped-types';
import { CreateCvDto } from './create-cv.dto.js';

// Same rules as CreateCvDto, every field optional.
export class UpdateCvDto extends PartialType(CreateCvDto, {
  skipNullProperties: false,
}) {}
