import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

// Same rules, every field optional. skipNullProperties: false (as in TP1's
// UpdateTodoDto): a field may be left out, but null is refused.
export class UpdateUserDto extends PartialType(CreateUserDto, {
  skipNullProperties: false,
}) {}
