import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Article } from './article.schema';

export type HearingAidDocument = HearingAid & Document;

@Schema()
export class HearingAid extends Article {}

export const HearingAidSchema = SchemaFactory.createForClass(HearingAid);
