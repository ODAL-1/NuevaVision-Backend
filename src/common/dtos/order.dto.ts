import {
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { OrderState } from '../enums/order-state.enum';
import { BillingDataDTO } from './billing-data.dto';
import { Type } from 'class-transformer';
import { SubOrderDTO } from './sub.order.dto';
import { OrderArticleDTO } from './order-article';
import { FrameDetailsDTO } from './frame-details.dto';

export class OrderDTO {
  @IsNotEmpty()
  @IsString()
  orderNumber: string;

  @IsNotEmpty()
  @IsEnum(OrderState)
  state: OrderState;

  @IsNotEmpty()
  @IsString()
  @IsMongoId()
  client: string;

  @IsOptional()
  @IsString()
  @IsMongoId()
  doctor?: string;

  @IsOptional()
  @IsString()
  owner?: string;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => BillingDataDTO)
  billing: BillingDataDTO;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => SubOrderDTO)
  subOrder: SubOrderDTO[];

  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => OrderArticleDTO)
  articles: OrderArticleDTO[];

  @IsOptional()
  @ValidateNested()
  @Type(() => FrameDetailsDTO)
  details?: FrameDetailsDTO;
}
