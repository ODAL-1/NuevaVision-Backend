import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FrameDetailsDTO {
  @ApiPropertyOptional({ example: 'Metal' })
  @IsOptional()
  @IsString()
  material?: string;

  @ApiPropertyOptional({ example: 'Rectangular' })
  @IsOptional()
  @IsString()
  shape?: string;

  @ApiPropertyOptional({ example: 'Full Frame' })
  @IsOptional()
  @IsString()
  frameType?: string;

  @ApiPropertyOptional({ example: '52' })
  @IsOptional()
  @IsString()
  caliber?: string;

  @ApiPropertyOptional({ example: '18' })
  @IsOptional()
  @IsString()
  bridge?: string;

  @ApiPropertyOptional({ example: '140' })
  @IsOptional()
  @IsString()
  majorDiagonal?: string;

  @ApiPropertyOptional({ example: '32' })
  @IsOptional()
  @IsString()
  arcHeight?: string;
}
