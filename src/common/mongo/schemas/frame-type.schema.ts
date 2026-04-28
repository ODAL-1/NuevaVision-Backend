import { Prop, Schema } from '@nestjs/mongoose';

export type FrameTypeDocument = FrameType & Document;

@Schema({ timestamps: true })
export class FrameType {
  @Prop({ required: true })
  name: string;
}
