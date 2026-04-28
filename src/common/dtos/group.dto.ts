import {
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
  IsMongoId,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { LensType } from 'src/common/enums/lens-type.enum';

class RangeDTO {
  @IsNotEmpty()
  @ApiProperty({ description: 'Valor inicial del rango' })
  x: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Valor final del rango' })
  y: number;
}

export class GroupDTO {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Nombre del grupo' })
  groupName: string;

  @IsEnum(LensType)
  @ApiProperty({ description: 'Tipo de lente para el grupo', enum: LensType })
  lensType: LensType;

  @IsObject()
  @ValidateNested()
  @Type(() => RangeDTO)
  @ApiProperty({
    description: 'Rango esférico del grupo',
    type: RangeDTO,
  })
  sphericalRange: RangeDTO;

  @IsObject()
  @ValidateNested()
  @Type(() => RangeDTO)
  @ApiProperty({
    description: 'Rango cilíndrico del grupo',
    type: RangeDTO,
  })
  cylindricalRange: RangeDTO;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => RangeDTO)
  @ApiProperty({
    description: 'Rango adición del grupo (en revision)',
    type: RangeDTO,
  })
  additionRange?: RangeDTO;

  @IsOptional()
  @IsNumber()
  @ApiProperty({
    description: 'Valor de adición del grupo (en revision)',
    type: Number,
  })
  addition?: number;

  @IsOptional()
  @IsString({ each: true })
  @IsMongoId({ each: true })
  @ApiProperty({
    description:
      'Arreglo de cristales asociados al grupo; si tiene alguno asociado',
    type: [String],
    required: false,
  })
  lenses?: string[];
}
