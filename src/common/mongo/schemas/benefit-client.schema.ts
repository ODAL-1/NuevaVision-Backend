import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { Client } from './client.schema';

export type BenefitClientDocument = BenefitClient & Document;

@Schema()
export class BenefitClient extends Client {
  @Prop({ required: false })
  email: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: false })
  lastName: string;

  @Prop({ required: false, unique: false })
  document: string;

  @Prop({ required: false })
  phoneNumber: string;

  @Prop({ required: false })
  address: string;

  @Prop({ required: true })
  discountedValue: number;

  @Prop({ required: true })
  isActive: boolean;
}

export const BenefitClientSchema = SchemaFactory.createForClass(BenefitClient);
