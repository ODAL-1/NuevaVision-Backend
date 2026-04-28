import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { Client, ClientSchema } from 'src/common/mongo/schemas/client.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';
import {
  BenefitClient,
  BenefitClientSchema,
} from 'src/common/mongo/schemas/benefit-client.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([
      {
        name: Client.name,
        schema: ClientSchema,
        discriminators: [
          {
            name: BenefitClient.name,
            schema: BenefitClientSchema,
          },
        ],
      },
    ]),
    JwtConfigModule,
  ],
  providers: [ClientService],
  controllers: [ClientController],
})
export class ClientModule {}
