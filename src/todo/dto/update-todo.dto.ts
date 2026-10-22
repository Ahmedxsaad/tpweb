import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, ValidateIf } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';
import { StatusEnum } from '../enums/status.enum.js';
import { AddTodoDto } from './add-todo.dto.js';

// Fields may be omitted but not set to null: @IsOptional() would let
// {"name": null} through to a NOT NULL column and fail as a 500.
export class UpdateTodoDto extends PartialType(AddTodoDto, {
  skipNullProperties: false,
}) {
  @ValidateIf((_dto, value) => value !== undefined)
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.isEnum })
  status?: StatusEnum;
}
