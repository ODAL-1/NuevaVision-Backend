import {
  Prescription,
  PrescriptionSchema,
} from './../common/mongo/schemas/prescription.schema';
import { Module } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { PrescriptionController } from './prescription.controller';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([
      {
        name: Prescription.name,
        schema: PrescriptionSchema,
      },
    ]),
    JwtConfigModule,
  ],
  providers: [PrescriptionService],
  controllers: [PrescriptionController],
})
export class PrescriptionModule {}

