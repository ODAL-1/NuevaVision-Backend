import { SchemaFactory, Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { OrderState } from 'src/common/enums/order-state.enum';
import { BillingData, BillingDataSchema } from './billing-data.schema';
import * as mongooseAutoPopulate from 'mongoose-autopopulate';
import { FrameDetails, FrameDetailsSchema } from './frame-details.schema';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true, index: true })
  orderNumber: string;

  @Prop({
    required: true,
    index: true,
    default: OrderState.Registered,
  })
  state: OrderState;

  @Prop({
    required: true,
    type: mongoose.Types.ObjectId,
    ref: 'Client',
    autopopulate: true,
  })
  client: string;

  @Prop({
    required: false,
    type: mongoose.Types.ObjectId,
    ref: 'Doctor',
    autopopulate: true,
  })
  doctor?: string;

  @Prop({
    required: false,
  })
  owner?: string;

  @Prop({
    required: true,
    type: BillingDataSchema,
    _id: false,
  })
  billing: BillingData;

  @Prop({
    required: false,
    type: [
      {
        prescription: {
          type: mongoose.Types.ObjectId,
          ref: 'Prescription',
          autopopulate: true,
        },
        articles: [
          {
            article: {
              type: mongoose.Schema.Types.ObjectId,
              ref: 'Article',
              autopopulate: true,
              required: true,
            },
            quantity: {
              type: Number,
              required: true,
              default: 1,
              min: 1,
            },
          },
        ],
      },
    ],
    _id: false,
  })
  subOrders?: {
    prescription: string;
    articles: {
      article: string;
      quantity: number;
    }[];
  };

  @Prop({
    required: true,
    type: [
      {
        article: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Article',
          autopopulate: true,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          default: 1,
          min: 1,
        },
      },
    ],
    default: [],
  })
  articles: {
    article: string;
    quantity: number;
  }[];

  @Prop({
    type: FrameDetailsSchema,
    required: false,
    _id: false,
  })
  details?: FrameDetails;
}

export const OrderSchema = SchemaFactory.createForClass(Order).plugin(
  mongooseAutoPopulate as any,
);
