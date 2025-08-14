// consumers.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { ConsumersService } from './consumers.service';
import { getModelToken } from '@nestjs/sequelize';
import { Consumer } from '../models/consumer.model';
import { NotFoundException } from '@nestjs/common';

const mockConsumerModel = {
  schema: jest.fn().mockReturnThis(),
  create: jest.fn(),
  findAll: jest.fn(),
  findByPk: jest.fn(),
  update: jest.fn(),
  destroy: jest.fn(),
};

describe('ConsumersService', () => {
  let service: ConsumersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ConsumersService,
        {
          provide: getModelToken(Consumer),
          useValue: mockConsumerModel,
        },
      ],
    }).compile();

    service = module.get<ConsumersService>(ConsumersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const schema = 'test_schema';
  const userId = 'user123';
  const consumerId = 'consumer123';

  it('should create a new consumer', async () => {
    const dto = { name: 'John' };
    mockConsumerModel.create.mockResolvedValue({ id: consumerId, ...dto });

    const result = await service.create(dto as any, userId, schema);
    expect(mockConsumerModel.schema).toHaveBeenCalledWith(schema);
    expect(mockConsumerModel.create).toHaveBeenCalledWith({
      ...dto,
      created_by: userId,
      updated_by: userId,
    });
    expect(result).toEqual({ id: consumerId, ...dto });
  });

  it('should find all consumers', async () => {
    const consumers = [{ id: 1 }, { id: 2 }];
    mockConsumerModel.findAll.mockResolvedValue(consumers);

    const result = await service.findAll(schema);
    expect(mockConsumerModel.schema).toHaveBeenCalledWith(schema);
    expect(mockConsumerModel.findAll).toHaveBeenCalledWith({ paranoid: false });
    expect(result).toEqual(consumers);
  });

  it('should find a consumer by ID', async () => {
    const consumer = { id: consumerId };
    mockConsumerModel.findByPk.mockResolvedValue(consumer);

    const result = await service.findOne(consumerId, schema);
    expect(result).toEqual(consumer);
  });

  it('should update a consumer', async () => {
    const dto = { first_name: 'Updated Name' };
    const updated = [{ id: consumerId, ...dto }];
    mockConsumerModel.update.mockResolvedValue([1, updated]);

    const result = await service.update(consumerId, dto, schema);
    expect(mockConsumerModel.update).toHaveBeenCalledWith(dto, {
      where: { consumer_id: consumerId },
      returning: true,
    });
    expect(result).toEqual([1, updated]);
  });

  it('should delete a consumer', async () => {
    mockConsumerModel.destroy.mockResolvedValue(1);

    const result = await service.remove(consumerId, schema);
    expect(mockConsumerModel.destroy).toHaveBeenCalledWith({
      where: { consumer_id: consumerId },
    });
    expect(result).toBe(1);
  });

  it('should toggle block status', async () => {
    const consumer = { is_blocked: false, save: jest.fn() };
    mockConsumerModel.findByPk.mockResolvedValue(consumer);

    const result = await service.blockUnblock(consumerId, schema);
    expect(result.is_blocked).toBe(true);
  });

  it('should throw NotFoundException on block if consumer not found', async () => {
    mockConsumerModel.findByPk.mockResolvedValue(null);

    await expect(service.blockUnblock(consumerId, schema)).rejects.toThrow(NotFoundException);
  });

  it('should toggle test consumer flag', async () => {
    const consumer = { is_test_consumer: false, save: jest.fn() };
    mockConsumerModel.findByPk.mockResolvedValue(consumer);

    const result = await service.testConsumer(consumerId, schema);
    expect(result.is_test_consumer).toBe(true);
  });

  it('should throw NotFoundException on testConsumer if not found', async () => {
    mockConsumerModel.findByPk.mockResolvedValue(null);

    await expect(service.testConsumer(consumerId, schema)).rejects.toThrow(NotFoundException);
  });
});
