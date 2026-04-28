import { Prop, Schema } from '@nestjs/mongoose';

export type ShapeDocument = Shape & Document;

@Schema({ timestamps: true })
export class Shape {
  @Prop({ required: true })
  name: string;
}
