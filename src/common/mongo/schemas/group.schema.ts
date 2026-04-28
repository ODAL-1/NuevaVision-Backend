import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { LensType } from 'src/common/enums/lens-type.enum';

interface Range {
  x: number;
  y: number;
}

export type GroupDocument = Group & Document;

@Schema({ timestamps: true })
export class Group {
  @Prop({ required: true, index: true })
  groupName: string;

  @Prop({ required: true, enum: LensType })
  lensType: LensType;

  @Prop({ required: true, type: Object })
  sphericalRange: Range;

  @Prop({ required: true, type: Object })
  cylindricalRange: Range;

  @Prop({ required: false, type: Object })
  additionRange: Range;

  @Prop({ required: false })
  addition: number;

  @Prop({
    required: false,
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Article',
        autopopulate: true,
      },
    ],
    default: [],
  })
  lenses: string[];
}

export const GroupSchema = SchemaFactory.createForClass(Group);
