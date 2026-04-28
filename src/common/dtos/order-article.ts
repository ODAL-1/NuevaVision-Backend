import {
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';

export class OrderArticleDTO {
  @IsNotEmpty()
  @IsString()
  @IsMongoId()
  article: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  quantity: number;
}
