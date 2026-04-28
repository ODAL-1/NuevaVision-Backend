import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ClientDocument = Client & Document;

@Schema({
  timestamps: true,
  discriminatorKey: 'type',
})
export class Client {
  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true })
  document: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true })
  address: string;
}

export const ClientSchema = SchemaFactory.createForClass(Client);
