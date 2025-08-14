// create-consumer.dto.ts
import { IsString } from 'class-validator';

export class CreateConsumerDto {
  @IsString()
  first_name: string;
  @IsString()
  last_name: string;

  email: string;

  @IsString()
  address: string;
  @IsString()
  phone: string;

  @IsString()
  created_by?: string;

  @IsString()
  updated_by?: string;
}
