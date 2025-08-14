import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Consumer } from '../models/consumer.model';
import { CreateConsumerDto } from './dto/create-consumer.dto';
import { PinoLogger, InjectPinoLogger } from 'nestjs-pino';

@Injectable()
export class ConsumersService {
  constructor(
    @InjectModel(Consumer)
    private consumerModel: typeof Consumer,
    @InjectPinoLogger(ConsumersService.name)
    private readonly logger: PinoLogger,
  ) {}

  async create(
    createConsumerDto: CreateConsumerDto,
    userId: string,
    schema: string,
  ): Promise<Consumer> {
    this.logger.info({ userId, schema }, 'Creating new consumer');
    const result = await this.consumerModel.schema(schema).create({
      ...createConsumerDto,
      created_by: userId,
      updated_by: userId,
    } as any);
    this.logger.debug({ consumerId: result.consumer_id }, 'Consumer created');
    return result;
  }

  async findAll(schema: string) {
    this.logger.info({ schema }, 'Finding all consumers');
    return this.consumerModel.schema(schema).findAll({ paranoid: false });
  }

  async findOne(consumer_id: string, schema: string) {
    this.logger.info({ consumer_id, schema }, 'Finding one consumer');
    return this.consumerModel.schema(schema).findByPk(consumer_id);
  }

  async update(
    consumer_id: string,
    dto: Partial<CreateConsumerDto>,
    schema: string,
  ) {
    this.logger.info({ consumer_id, schema }, 'Updating consumer');
    try {
      const result = await this.consumerModel.schema(schema).update(dto, {
        where: { consumer_id },
        returning: true,
      });
      this.logger.debug({ consumer_id, updated: result[0] }, 'Consumer updated');
      return result;
    } catch (error) {
      this.logger.error(error, 'Error updating consumer');
      throw error;
    }
  }

  async remove(id: string, schema: string): Promise<number> {
    this.logger.warn({ id, schema }, 'Removing consumer');
    try {
      const result = await this.consumerModel
        .schema(schema)
        .destroy({ where: { consumer_id: id } });
      this.logger.debug({ id, result }, 'Consumer removed');
      return result;
    } catch (error) {
      this.logger.error(error, 'Error removing consumer');
      throw error;
    }
  }

  async blockUnblock(id: string, schema: string): Promise<Consumer> {
    this.logger.info({ id, schema }, 'Toggling block status');
    const consumer = await this.consumerModel.schema(schema).findByPk(id);
    if (!consumer) throw new NotFoundException('Consumer not found');

    consumer.is_blocked = !consumer.is_blocked;
    await consumer.save();
    this.logger.debug({ id, blocked: consumer.is_blocked }, 'Block status updated');
    return consumer;
  }

  async testConsumer(id: string, schema: string): Promise<Consumer> {
    this.logger.info({ id, schema }, 'Toggling test consumer status');
    const consumer = await this.consumerModel.schema(schema).findByPk(id);
    if (!consumer) throw new NotFoundException('Consumer not found');

    consumer.is_test_consumer = !consumer.is_test_consumer;
    await consumer.save();
    this.logger.debug({ id, is_test_consumer: consumer.is_test_consumer }, 'Test consumer status updated');
    return consumer;
  }
}
