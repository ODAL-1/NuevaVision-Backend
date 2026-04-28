import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';
import { FrameDetailsSchema, FrameDetails } from './frame-details.schema';

export type FrameDocument = Frame & Document;

@Schema({ timestamps: true })
export class Frame extends Article {
  @Prop({ required: false })
  name: string;

  @Prop({ required: true, index: true })
  brand: string;

  @Prop({ required: true, index: true })
  model: string;

  @Prop({ required: true })
  style: string;

  @Prop({ required: true })
  isSunglasses: boolean;

  @Prop({
    type: FrameDetailsSchema,
    required: false,
    _id: false,
  })
  details?: FrameDetails;
}

export const FrameSchema = SchemaFactory.createForClass(Frame);
