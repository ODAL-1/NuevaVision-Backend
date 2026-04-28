import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ArticleDTO } from './article.dto';
import { ArticleType } from '../enums/article-type.enum';

export class TreatmentDTO extends ArticleDTO {
  @ApiProperty({
    description: 'Tipo de artículo al que se aplica el tratamiento',
    enum: ArticleType,
  })
  @IsNotEmpty()
  @IsEnum(ArticleType)
  appliesTo: ArticleType;
}
