import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class MockUserMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Mock a logged-in user
    req['user'] = {
      id: '00000000-0000-0000-0000-000000000001', // replace with a valid UUID
      name: 'Test User',
    };
    next();
  }
}
