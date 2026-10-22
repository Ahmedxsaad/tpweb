import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';
import {
  TODO_DESCRIPTION_MIN_LENGTH,
  TODO_NAME_MAX_LENGTH,
  TODO_NAME_MIN_LENGTH,
} from '../todo.constants.js';

export class AddTodoDto {
  @IsNotEmpty({ message: VALIDATION_MESSAGES.required })
  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(TODO_NAME_MIN_LENGTH, { message: VALIDATION_MESSAGES.minLength })
  @MaxLength(TODO_NAME_MAX_LENGTH, { message: VALIDATION_MESSAGES.maxLength })
  name: string;

  @IsNotEmpty({ message: VALIDATION_MESSAGES.required })
  @IsString({ message: VALIDATION_MESSAGES.isString })
  @MinLength(TODO_DESCRIPTION_MIN_LENGTH, {
    message: VALIDATION_MESSAGES.minLength,
  })
  description: string;
}
