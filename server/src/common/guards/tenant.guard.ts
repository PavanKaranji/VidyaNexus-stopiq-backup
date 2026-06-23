import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const user: any = request.user; // This is injected by JwtAuthGuard previously

    if (!user || (!user.tenantId && !user.organizationId)) {
      throw new UnauthorizedException('Tenant context is missing from token payload.');
    }

    // Assign the tenant context back to the request so controllers can trust it
    request['tenantId'] = user.tenantId || user.organizationId;

    return true;
  }
}
