import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { PaymentType } from 'src/common/enums/payment-type.enum';

export type BillingDataDocument = BillingData & Document;

@Schema()
export class BillingData {
  @Prop({ required: true })
  total: number;

  @Prop({ required: true })
  cost: number;

  @Prop({ required: true })
  deposit: number;

  @Prop({ required: false, enum: PaymentType })
  depositType: PaymentType;

  @Prop({ required: true, enum: PaymentType })
  paymentType: PaymentType;

  @Prop({
    required: false,
    _id: false,
    type: [
      {
        type: mongoose.Types.ObjectId,
        ref: 'Client',
        autopopulate: true,
      },
    ],
    default: [],
  })
  benefits?: string[];

  @Prop({ required: false, default: 0 })
  balance?: number;

  @Prop({ required: false, default: 0 })
  discount?: number;

  @Prop({ required: false, default: 0 })
  paymentAmount?: number;
}

export const BillingDataSchema = SchemaFactory.createForClass(BillingData);
