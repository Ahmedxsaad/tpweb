import { IsEnum, IsOptional, IsString } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages.js';
import { StatusEnum } from '../enums/status.enum.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';






export class SearchTodoDto extends PaginationDto {
  @IsOptional()
  @IsString({
    message: VALIDATION_MESSAGES.isString // validation pipie checks automatically
  })
  search?: string;


  @IsOptional()
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.isEnum })
  status?: StatusEnum; //pending or done or in_progress 
}
