import { IsNotEmpty, IsNumberString } from 'class-validator';

export class PriceRangeDto {
  @IsNotEmpty()
  @IsNumberString()
  minPrice: string;

  @IsNotEmpty()
  @IsNumberString()
  maxPrice: string;
}
