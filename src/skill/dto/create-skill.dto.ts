import { IsRequiredString } from '../../common/validation/is-required-string.decorator.js';

export class CreateSkillDto {
  @IsRequiredString()
  designation: string;
}
