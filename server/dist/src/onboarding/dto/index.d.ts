declare class CoreStaffMemberDto {
    name: string;
    email: string;
    phone?: string;
}
export declare class AssignCoreStaffDto {
    organizationId: string;
    branchId: string;
    principal: CoreStaffMemberDto;
    accountant: CoreStaffMemberDto;
}
export declare class SeedOnboardingStepsDto {
    organizationId: string;
}
export {};
