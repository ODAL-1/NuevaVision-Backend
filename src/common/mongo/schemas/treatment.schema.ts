import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';
import { ArticleType } from 'src/common/enums/article-type.enum';

export type TreatmentDocument = Treatment & Document;

@Schema()
export class Treatment extends Article {
  @Prop({ required: true, enum: ArticleType })
  appliesTo: ArticleType;
}

export const TreatmentSchema = SchemaFactory.createForClass(Treatment);
