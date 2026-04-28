import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/common/mongo/schemas/user.schema';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';
import { Doctor, DoctorSchema } from 'src/common/mongo/schemas/doctor.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: Doctor.name,
        schema: DoctorSchema,
      },
    ]),
    JwtConfigModule,
  ],
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService],
})
export class UserModule {}
