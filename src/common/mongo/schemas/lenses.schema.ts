import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';
import { LensType } from 'src/common/enums/lens-type.enum';
import { ProductOrigin } from 'src/common/enums/product-origin.enum';

export type LensesDocument = Lenses & Document;

@Schema()
export class Lenses extends Article {
  @Prop({ required: true, enum: LensType })
  lensType: LensType;

  @Prop({ required: true, enum: ProductOrigin })
  productOrigin: ProductOrigin;
}

export const LensesSchema = SchemaFactory.createForClass(Lenses);
