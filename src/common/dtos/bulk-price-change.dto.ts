import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class BulkPriceChangeDTO {
  @ApiProperty({
    description: 'Lista de ID de artículos para actualizar',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  articleIds: string[];

  @ApiProperty({
    description:
      'Consulta de búsqueda para filtrar artículos (por modelo, marca o estilo)',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  query: string;

  @ApiProperty({
    description: 'El nuevo precio que se aplicará a los artículos filtrados',
    type: Number,
  })
  @IsNumber()
  newPrice: number;
}
