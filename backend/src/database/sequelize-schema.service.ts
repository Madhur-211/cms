import { Injectable, Scope, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { REQUEST } from '@nestjs/core';
import express from 'express';

import { Consumer } from '../models/consumer.model';
import { CustomField } from '../models/custom-field.model';

@Injectable({ scope: Scope.REQUEST })
export class SequelizeSchemaService {
  private schema: string;

  constructor(
    @Inject(REQUEST) private readonly req: express.Request,
    private readonly sequelize: Sequelize,
  ) {
    this.schema = req['schema'];
  }

  async getModel<T>(model: any): Promise<T> {
    if (!this.schema) throw new Error('Schema not set in request');
    return model.schema(this.schema) as T;
  }

  async findAllConsumers() {
    const ConsumerModel = await this.getModel(Consumer);
    // return ConsumerModel.findAll({ paranoid: false });
  }
}
