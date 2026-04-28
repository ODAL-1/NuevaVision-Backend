import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { LensType } from 'src/common/enums/lens-type.enum';
import { ProductOrigin } from 'src/common/enums/product-origin.enum';
import { ArticleDTO } from './article.dto';
import { Ranges } from '../interfaces/ranges.interface';

export class LensesDTO extends ArticleDTO {
  @ApiProperty({
    description: 'Tipo de lente',
    enum: LensType,
  })
  @IsNotEmpty()
  @IsEnum(LensType)
  lensType: LensType;

  @ApiProperty({
    description: 'Origen del producto',
    enum: ProductOrigin,
  })
  @IsNotEmpty()
  @IsEnum(ProductOrigin)
  productOrigin: ProductOrigin;

  @ApiProperty({
    description: 'Rangos del lente (e.g., esfera, cilindro, eje)',
    type: Object,
    required: false,
  })
  ranges: Ranges;
}
