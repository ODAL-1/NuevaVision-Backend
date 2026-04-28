import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DATA TRANSFER OBJECT: Es una clase especial utilizada para transmitir datos, en este caso,
 * "ArticleDTO" se utiliza para administrar y validar la información de un nuevo artículo.
 */
export class ArticleDTO {
  @ApiProperty({
    description: 'Nombre del artículo',
    example: 'Anti reflejo',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Precio del artículo',
    example: 1999.99,
  })
  @IsNotEmpty()
  @IsNumber()
  price: number;

  @ApiProperty({
    description: 'Moneda utilizada para el precio',
    example: 'UYU',
  })
  @IsNotEmpty()
  @IsString()
  currency: string;

  @ApiProperty({
    description: 'Cantidad disponible del artículo',
    example: 15,
  })
  @IsNotEmpty()
  @IsNumber()
  quantity: number;
}
