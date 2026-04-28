import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { UserModule } from 'src/user/user.module';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';

@Module({
  imports: [DatabaseModule, UserModule, JwtConfigModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
