import { SchemaFactory, Prop, Schema } from '@nestjs/mongoose';
import { EyeDataSchema } from './eye-data.schema';

export type PrescriptionDocument = Prescription & Document;
@Schema()
export class Prescription {
  @Prop({ required: true })
  document: string;

  @Prop({
    type: {
      leftEye: { type: EyeDataSchema, required: true, _id: false },
      rightEye: { type: EyeDataSchema, required: true, _id: false },
    },
    required: false,
    _id: false,
  })
  near: Record<string, any>;

  @Prop({
    type: {
      leftEye: { type: EyeDataSchema, required: true, _id: false },
      rightEye: { type: EyeDataSchema, required: true, _id: false },
    },
    required: false,
    _id: false,
  })
  far: Record<string, any>;

  @Prop({ required: false })
  observations?: string;
}

export const PrescriptionSchema = SchemaFactory.createForClass(Prescription);

PrescriptionSchema.index({ document: 1, near: 1, far: 1 }, { unique: true });
