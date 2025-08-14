// src/consumers/consumers.module.ts
import { Module } from '@nestjs/common';
import { ConsumersService } from './consumers.service';
import { ConsumersController } from './consumers.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Consumer } from '../models/consumer.model';

@Module({
  imports: [SequelizeModule.forFeature([Consumer])],
  controllers: [ConsumersController],
  providers: [ConsumersService],
})
export class ConsumersModule {}
