import {
  IsArray,
  IsEnum,
  IsMongoId,
  IsNumber,
  IsOptional,
} from 'class-validator';
import { PaymentType } from '../enums/payment-type.enum';

export class BillingDataDTO {
  @IsNumber()
  total: number;

  @IsNumber()
  cost: number;

  @IsNumber()
  deposit: number;

  @IsEnum(PaymentType)
  depositType: PaymentType;

  @IsEnum(PaymentType)
  paymentType: PaymentType;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  benefits?: string[];

  @IsOptional()
  @IsNumber()
  balance?: number;

  @IsOptional()
  @IsNumber()
  discount?: number;

  @IsOptional()
  @IsNumber()
  paymentAmount?: number;
}
