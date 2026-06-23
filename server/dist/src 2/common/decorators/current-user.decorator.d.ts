export interface CurrentUserPayload {
    userId: string;
    firebaseUid?: string;
    branchId?: string;
    organizationId?: string;
    tenantId?: string;
    role: string;
    email?: string;
}
export declare const CurrentUser: (...dataOrPipes: (keyof CurrentUserPayload | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
