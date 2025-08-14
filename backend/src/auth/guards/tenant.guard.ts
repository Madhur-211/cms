import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const userSchema = request.schema; // Set from JWT
    const paramSchema = request.params?.schema || request.body?.schema;

    // Block access if user tries to act on a different schema
    if (paramSchema && paramSchema !== userSchema) {
      throw new ForbiddenException('Access to unauthorized schema denied');
    }

    return true;
  }
}
