import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CustomField } from '../models/custom-field.model';
import { ConsumerCustomFieldValue } from '../models/consumer-custom-field-value.model';
import { PinoLogger } from 'nestjs-pino';
// import { Span } from '@nestjs/otel';

@Injectable()
export class CustomFieldsService {
  constructor(
    @InjectModel(CustomField)
    private customFieldModel: typeof CustomField,

    @InjectModel(ConsumerCustomFieldValue)
    private customFieldValueModel: typeof ConsumerCustomFieldValue,

    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(CustomFieldsService.name);
  }

  // @Span('createCustomField')
  async createCustomField(data: any, schema: string) {
    this.logger.info({ schema, data }, 'Creating custom field');
    return this.customFieldModel.schema(schema).create(data);
  }

  // @Span('assignCustomFieldValues')
  async assignCustomFieldValues(values: any[], schema: string) {
    this.logger.info({ count: values.length, schema }, 'Assigning custom field values');
    return this.customFieldValueModel.schema(schema).bulkCreate(values);
  }

  // @Span('getConsumerFields')
  async getConsumerFields(consumerId: string, schema: string) {
    this.logger.debug({ consumerId, schema }, 'Fetching consumer field values');
    return this.customFieldValueModel.schema(schema).findAll({
      where: { consumer_id: consumerId },
      include: [CustomField],
    });
  }
}
