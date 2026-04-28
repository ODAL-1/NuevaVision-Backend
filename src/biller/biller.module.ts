import { Module } from '@nestjs/common';
import { BillerService } from './biller.service';
import { BillerController } from './biller.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule.registerAsync({
      useFactory: () => ({
        headers: {
          Authorization: `Bearer ${process.env.BILLER_API_KEY}`,
        },
      }),
    }),
  ],
  providers: [
    BillerService,
    {
      provide: 'BILLER_API_URI',
      useValue: process.env.BILLER_URI,
    },
  ],
  controllers: [BillerController],
})
export class BillerModule {}

