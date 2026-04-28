import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Article,
  ArticleSchema,
} from 'src/common/mongo/schemas/article.schema';
import { Lenses, LensesSchema } from 'src/common/mongo/schemas/lenses.schema';
import {
  Accessory,
  AccessorySchema,
} from 'src/common/mongo/schemas/accessory.schema';
import {
  ContactLenses,
  ContactLensesSchema,
} from 'src/common/mongo/schemas/contact-lenses.schema';
import { Frame, FrameSchema } from 'src/common/mongo/schemas/frame.schema';
import {
  HearingAid,
  HearingAidSchema,
} from 'src/common/mongo/schemas/hearing-aid.schema';
import {
  Service,
  ServiceSchema,
} from 'src/common/mongo/schemas/service.schema';
import { DatabaseModule } from 'src/common/mongo/mongo.module';
import { ArticleController } from './article.controller';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';
import {
  Treatment,
  TreatmentSchema,
} from 'src/common/mongo/schemas/treatment.schema';
import { Group, GroupSchema } from 'src/common/mongo/schemas/group.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([
      {
        name: Article.name,
        schema: ArticleSchema,
        discriminators: [
          { name: Lenses.name, schema: LensesSchema },
          { name: Service.name, schema: ServiceSchema },
          { name: ContactLenses.name, schema: ContactLensesSchema },
          { name: Frame.name, schema: FrameSchema },
          { name: HearingAid.name, schema: HearingAidSchema },
          { name: Accessory.name, schema: AccessorySchema },
          { name: Treatment.name, schema: TreatmentSchema },
        ],
      },
      {
        name: Group.name,
        schema: GroupSchema,
      },
    ]),
    JwtConfigModule,
  ],
  providers: [ArticleService],
  controllers: [ArticleController],
})
export class ArticleModule {}
