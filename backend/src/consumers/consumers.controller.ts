import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ConsumersService } from './consumers.service';
import { CreateConsumerDto } from './dto/create-consumer.dto';
import { UpdateConsumerDto } from './dto/update-consumer.dto';
import { TenantGuard } from '../auth/guards/tenant.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Schema } from '../common/decorators/schema.decorator';
import { PinoLogger } from 'nestjs-pino';
// import { Span, TraceMethod } from '@nestjs/otel';

@ApiTags('consumers')
@UseGuards(JwtAuthGuard, TenantGuard)
@Controller('consumers')
export class ConsumersController {
  constructor(
    private readonly consumersService: ConsumersService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(ConsumersController.name);
  }

  @Post()
  // @TraceMethod()
  // @Span('create-consumer')
  async create(
    @Body() createConsumerDto: CreateConsumerDto,
    @CurrentUser() user: any,
    @Schema() schema: string,
  ) {
    this.logger.info({ userId: user.id, schema, body: createConsumerDto }, 'Creating consumer');
    return this.consumersService.create(createConsumerDto, user.id, schema);
  }

  @Get()
  // @TraceMethod()
  // @Span('find-all-consumers')
  findAll(@Schema() schema: string) {
    this.logger.info({ schema }, 'Fetching all consumers');
    return this.consumersService.findAll(schema);
  }

  @Get(':id')
  // @TraceMethod()
  // @Span('find-one-consumer')
  findOne(@Param('id') id: string, @Schema() schema: string) {
    this.logger.info({ id, schema }, 'Fetching single consumer');
    return this.consumersService.findOne(id, schema);
  }

  @Patch(':id')
  // @TraceMethod()
  // @Span('update-consumer')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateConsumerDto,
    @CurrentUser() user: any,
    @Schema() schema: string,
  ) {
    this.logger.info({ id, schema, userId: user.id, update: updateDto }, 'Updating consumer');
    return this.consumersService.update(id, {
      ...updateDto,
      updated_by: user.id,
    }, schema);
  }

  @Delete(':id')
  // @TraceMethod()
  // @Span('remove-consumer')
  remove(@Param('id') id: string, @Schema() schema: string) {
    this.logger.info({ id, schema }, 'Removing consumer');
    return this.consumersService.remove(id, schema);
  }

  @Patch(':id/block')
  @ApiOperation({ summary: 'Change in block status' })
  // @TraceMethod()
  // @Span('block-unblock-consumer')
  blockUnblock(@Param('id') id: string, @Schema() schema: string) {
    this.logger.info({ id, schema }, 'Toggling block status');
    return this.consumersService.blockUnblock(id, schema);
  }

  @Patch(':id/test')
  @ApiOperation({ summary: 'Change in Test Consumer status' })
  // @TraceMethod()
  // @Span('toggle-test-consumer')
  testConsumer(@Param('id') id: string, @Schema() schema: string) {
    this.logger.info({ id, schema }, 'Toggling test consumer status');
    return this.consumersService.testConsumer(id, schema);
  }
}
