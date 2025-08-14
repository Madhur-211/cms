// src/auth/decorators/schema.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Schema = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.schema;
  },
);
