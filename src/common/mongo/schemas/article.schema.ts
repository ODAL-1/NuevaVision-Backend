import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ArticleDocument = Article & Document;
/**
 * Ancestro común de todos los sub-tipos de articulo.
 *
 * Se utiliza un campo discriminador
 *  para identificar de que tipo es cada articulo.
 */
@Schema({ discriminatorKey: 'type', timestamps: true })
export class Article {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  currency: string;

  @Prop({ required: true })
  stock: number;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
