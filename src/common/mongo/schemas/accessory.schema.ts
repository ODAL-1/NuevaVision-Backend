import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';

export type AccessoryDocument = Accessory & Document;

@Schema()
export class Accessory extends Article {}

export const AccessorySchema = SchemaFactory.createForClass(Accessory);
