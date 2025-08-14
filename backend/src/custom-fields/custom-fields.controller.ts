import {
  Controller,
  Post,
  Body,
  Param,
  UseGuards,
  Get,
} from '@nestjs/common';
import { CustomFieldsService } from './custom-fields.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantGuard } from '../auth/guards/tenant.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Schema } from '../common/decorators/schema.decorator';
import { PinoLogger } from 'nestjs-pino';
// import { Span } from 'nestjs-otel';

@Controller('custom-fields')
@UseGuards(JwtAuthGuard, TenantGuard)
export class CustomFieldsController {
  constructor(
    private readonly customFieldsService: CustomFieldsService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(CustomFieldsController.name);
  }

  @Post()
  // @Span('CustomFieldsController.createField')
  async createField(@Body() body: any, @CurrentUser() user: any, @Schema() schema: any) {
    const userId = user.id;
    const payload = {
      ...body,
      created_by: userId,
      updated_by: userId,
    };

    this.logger.info({ schema, userId, payload }, 'Creating custom field');
    return this.customFieldsService.createCustomField(payload, schema);
  }

  @Post('consumer/:id/values')
  // @Span('CustomFieldsController.assignValuesToConsumer')
  async assignValuesToConsumer(
    @Param('id') consumerId: string,
    @Body() values: { custom_field_id: string; value: string }[],
    @CurrentUser() user: any,
    @Schema() schema: any,
  ) {
    const userId = user.id;
    const prepared = values.map((val) => ({
      ...val,
      consumer_id: consumerId,
      created_by: userId,
      updated_by: userId,
    }));

    this.logger.info(
      { schema, consumerId, fieldCount: values.length, userId },
      'Assigning custom field values to consumer',
    );
    return this.customFieldsService.assignCustomFieldValues(prepared, schema);
  }

  @Get('consumer/:id/values')
  // @Span('CustomFieldsController.getConsumerFieldValues')
  async getConsumerFieldValues(@Param('id') consumerId: string, @Schema() schema: any) {
    this.logger.info({ schema, consumerId }, 'Fetching custom field values for consumer');
    return this.customFieldsService.getConsumerFields(consumerId, schema);
  }
}
