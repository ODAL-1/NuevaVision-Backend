import { Prop, Schema } from '@nestjs/mongoose';

export type MaterialDocument = Material & Document;

@Schema({ timestamps: true })
export class Material {
  @Prop({ required: true })
  name: string;
}
