import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class DoctorDTO {
  @ApiProperty({
    description: 'El nombre del doctor',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'La fecha de cuando se creo la entrada del doctor',
    type: Date,
    required: false,
  })
  @IsOptional()
  createdAt?: Date;
}
