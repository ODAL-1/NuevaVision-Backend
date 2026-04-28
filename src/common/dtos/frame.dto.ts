import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArticleDTO } from './article.dto';

export class FrameDTO extends ArticleDTO {
  @ApiPropertyOptional({
    description: 'Nombre del armazón',
  })
  @IsOptional()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Marca del armazón',
  })
  @IsNotEmpty()
  @IsString()
  brand: string;

  @ApiProperty({
    description: 'Modelo del armazón',
  })
  @IsNotEmpty()
  @IsString()
  model: string;

  @ApiProperty({
    description: 'Estilo del armazón',
  })
  @IsNotEmpty()
  @IsString()
  style: string;

  @ApiProperty({
    description: 'Indica si es anteojo de sol',
    example: true,
  })
  @IsNotEmpty()
  @IsBoolean()
  isSunglasses: boolean;
}
