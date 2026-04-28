import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserCredentialsDTO {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'user@example.com or username123' })
  identifier: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'securePassword123' })
  password: string;
}
