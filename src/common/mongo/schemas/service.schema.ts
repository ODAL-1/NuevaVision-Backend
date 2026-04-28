import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';

export type ServiceDocument = Service & Document;

@Schema()
export class Service extends Article {}

export const ServiceSchema = SchemaFactory.createForClass(Service);
