import { Type } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EyeDataDTO } from './eye-data.dto';

export class EyePrescriptionDTO {
  @ApiProperty({
    description: 'Datos de la prescripción para el ojo izquierdo',
    type: EyeDataDTO,
  })
  @IsNotEmpty()
  @Type(() => EyeDataDTO)
  leftEye: EyeDataDTO;

  @ApiProperty({
    description: 'Datos de la prescripción para el ojo derecho',
    type: EyeDataDTO,
  })
  @IsNotEmpty()
  @Type(() => EyeDataDTO)
  rightEye: EyeDataDTO;
}
