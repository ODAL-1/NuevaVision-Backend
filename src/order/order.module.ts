import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from 'src/common/mongo/schemas/order.schema';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    JwtConfigModule,
  ],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
