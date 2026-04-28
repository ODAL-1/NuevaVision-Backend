import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';

export type ContactLensesDocument = ContactLenses & Document;

@Schema()
export class ContactLenses extends Article {}

export const ContactLensesSchema = SchemaFactory.createForClass(ContactLenses);
