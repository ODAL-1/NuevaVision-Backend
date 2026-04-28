import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ArticleModule } from './article/article.module';
import { OrderModule } from './order/order.module';
import { ClientModule } from './client/client.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { AppRequestLoggerMiddleware } from './common/middlewares/app-request-logger-middleware';
import { JwtConfigModule } from './jwt-config/jwt-config.module';
import { PrescriptionModule } from './prescription/prescription.module';
import { BillerModule } from './biller/biller.module';

@Module({
  imports: [
    ArticleModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    OrderModule,
    ClientModule,
    AuthModule,
    UserModule,
    JwtConfigModule,
    PrescriptionModule,
    BillerModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(AppRequestLoggerMiddleware).forRoutes('*');
  }
}
