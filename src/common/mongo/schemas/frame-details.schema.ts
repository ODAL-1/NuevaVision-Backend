import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type FrameDetailsDocument = FrameDetails & Document;

@Schema()
export class FrameDetails {
  @Prop({ required: true })
  material: string;

  @Prop({ required: true })
  shape: string;

  @Prop({ required: true })
  frameType: string;

  @Prop({ required: true })
  caliber: string;

  @Prop({ required: true })
  bridge: string;

  @Prop({ required: true })
  majorDiagonal: string;

  @Prop({ required: true })
  arcHeight: string;
}

export const FrameDetailsSchema = SchemaFactory.createForClass(FrameDetails);
