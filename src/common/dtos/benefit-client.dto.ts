import { IsBoolean, IsString, IsNumber } from 'class-validator';

export class BenefitClientDTO {
  @IsString()
  name: string;

  @IsNumber()
  discountedValue: number;

  @IsBoolean()
  isActive: boolean;
}
