import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateCvDto } from './create-cv.dto.js';

// Same rules as CreateCvDto, every field optional, except userId which is
// removed: the owner of a CV can't be changed by an update.
export class UpdateCvDto extends PartialType(
  OmitType(CreateCvDto, ['userId'] as const),
  { skipNullProperties: false },
) {}
