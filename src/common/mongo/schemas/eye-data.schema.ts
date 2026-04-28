import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EyeDataDocument = EyeData & Document;

@Schema()
export class EyeData {
  @Prop({ required: true })
  spherical: number;

  @Prop({ required: true })
  cylindrical: number;

  @Prop({ required: true })
  axis: number;

  @Prop({ required: false })
  pupilHeight?: number;

  @Prop({ required: false })
  pupilDistance?: number;
}

export const EyeDataSchema = SchemaFactory.createForClass(EyeData);
