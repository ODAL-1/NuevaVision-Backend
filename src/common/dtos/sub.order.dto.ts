import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsMongoId,
  IsNotEmpty,
  ValidateNested,
} from 'class-validator';

export class SubOrderDTO {
  @ApiProperty({
    type: String,
    description: 'Referencia a una prescripción',
    example: '607d1a5b5c146b2b88b8b8b8',
  })
  @IsMongoId()
  @IsNotEmpty()
  prescription: string;

  @ApiProperty({
    type: [Object],
    description: 'Referencia a un articulo, junto con una cantidad',
    example: [
      {
        article: '607d1a5b5c146b2b88b8b8b8',
        quantity: 2,
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Object)
  articles: {
    article: string;
    quantity: number;
  }[];
}
