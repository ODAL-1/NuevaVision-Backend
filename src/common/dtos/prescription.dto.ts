import { Type } from 'class-transformer';
import {
  IsDate,
  IsDateString,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EyePrescriptionDTO } from './eye-prescription.dto';

export class PrescriptionDTO {
  @ApiProperty({
    description: 'El documento del paciente',
    type: String,
  })
  @IsNotEmpty()
  document: string;

  @ApiProperty({
    description: 'Prescripción para visión de cerca',
    type: EyePrescriptionDTO,
  })
  @IsOptional()
  @Type(() => EyePrescriptionDTO)
  near?: EyePrescriptionDTO;

  @ApiProperty({
    description: 'Prescripción para visión de lejos',
    type: EyePrescriptionDTO,
  })
  @IsOptional()
  @Type(() => EyePrescriptionDTO)
  far?: EyePrescriptionDTO;

  @ApiProperty({
    description: 'Observaciones adicionales sobre la prescripción',
    type: String,
    required: false,
  })
  @IsOptional()
  observations?: string;

  @ApiProperty({
    description: 'Fecha de creación de la prescripción',
    type: Date,
  })
  @IsOptional()
  @IsDate()
  @IsDateString()
  createdAt?: Date;
}
