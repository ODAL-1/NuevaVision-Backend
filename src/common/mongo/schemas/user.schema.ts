import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Privilege } from 'src/common/enums/privilege.enum';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, index: true })
  email: string;

  @Prop({ required: true, unique: true, minlength: 3, maxlength: 20 })
  username: string;

  @Prop({ required: true })
  password: string;

  @Prop({ default: Privilege.Usuario })
  privilege: Privilege;

  @Prop({ required: false })
  profilePicture?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
