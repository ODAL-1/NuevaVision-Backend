import { IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EyeDataDTO {
  @ApiProperty({
    description: 'Valor esférico de la prescripción',
    type: Number,
  })
  @IsNumber()
  spherical: number;

  @ApiProperty({
    description: 'Valor cilíndrico de la prescripción',
    type: Number,
  })
  @IsNumber()
  cylindrical: number;

  @ApiProperty({
    description: 'Eje de la prescripción',
    type: Number,
  })
  @IsNumber()
  axis: number;

  @ApiProperty({
    description: 'Altura de la pupila, opcional',
    type: Number,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  pupilHeight?: number;

  @ApiProperty({
    description: 'Distancia pupilar, opcional',
    type: Number,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  pupilDistance?: number;
}
