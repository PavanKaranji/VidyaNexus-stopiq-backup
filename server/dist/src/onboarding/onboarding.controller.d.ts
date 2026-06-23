import { AssignCoreStaffDto, SeedOnboardingStepsDto } from './dto';
import { OnboardingService } from './onboarding.service';
export declare class OnboardingController {
    private readonly onboardingService;
    constructor(onboardingService: OnboardingService);
    initialize(dto: SeedOnboardingStepsDto): Promise<{
        organizationId: string;
        completedSteps: number;
        totalSteps: 8;
        progressPercent: number;
        nextStep: {
            readonly key: "ORGANIZATION_CREATED";
            readonly label: "Organization created";
        } | {
            readonly key: "BRANCH_CREATED";
            readonly label: "Branch created";
        } | {
            readonly key: "ROLE_ASSIGNMENT_COMPLETED";
            readonly label: "Principal and accountant assigned";
        } | {
            readonly key: "ACADEMIC_YEAR_CREATED";
            readonly label: "Academic year created";
        } | {
            readonly key: "CLASSES_CONFIGURED";
            readonly label: "Classes configured";
        } | {
            readonly key: "FEES_CONFIGURED";
            readonly label: "Fee configuration completed";
        } | {
            readonly key: "TIMETABLE_CONFIGURED";
            readonly label: "Timetable configured";
        } | {
            readonly key: "HOLIDAYS_CONFIGURED";
            readonly label: "Holidays configured";
        } | null;
        steps: {
            id: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            label: string;
            key: string;
            completedAt: Date | null;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
        }[];
        isSystemUsable: boolean;
    }>;
    getStatus(organizationId: string): Promise<{
        organizationId: string;
        completedSteps: number;
        totalSteps: 8;
        progressPercent: number;
        nextStep: {
            readonly key: "ORGANIZATION_CREATED";
            readonly label: "Organization created";
        } | {
            readonly key: "BRANCH_CREATED";
            readonly label: "Branch created";
        } | {
            readonly key: "ROLE_ASSIGNMENT_COMPLETED";
            readonly label: "Principal and accountant assigned";
        } | {
            readonly key: "ACADEMIC_YEAR_CREATED";
            readonly label: "Academic year created";
        } | {
            readonly key: "CLASSES_CONFIGURED";
            readonly label: "Classes configured";
        } | {
            readonly key: "FEES_CONFIGURED";
            readonly label: "Fee configuration completed";
        } | {
            readonly key: "TIMETABLE_CONFIGURED";
            readonly label: "Timetable configured";
        } | {
            readonly key: "HOLIDAYS_CONFIGURED";
            readonly label: "Holidays configured";
        } | null;
        steps: {
            id: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            label: string;
            key: string;
            completedAt: Date | null;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
        }[];
        isSystemUsable: boolean;
    }>;
    assignCoreStaff(dto: AssignCoreStaffDto): Promise<{
        principal: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
        accountant: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
        status: {
            organizationId: string;
            completedSteps: number;
            totalSteps: 8;
            progressPercent: number;
            nextStep: {
                readonly key: "ORGANIZATION_CREATED";
                readonly label: "Organization created";
            } | {
                readonly key: "BRANCH_CREATED";
                readonly label: "Branch created";
            } | {
                readonly key: "ROLE_ASSIGNMENT_COMPLETED";
                readonly label: "Principal and accountant assigned";
            } | {
                readonly key: "ACADEMIC_YEAR_CREATED";
                readonly label: "Academic year created";
            } | {
                readonly key: "CLASSES_CONFIGURED";
                readonly label: "Classes configured";
            } | {
                readonly key: "FEES_CONFIGURED";
                readonly label: "Fee configuration completed";
            } | {
                readonly key: "TIMETABLE_CONFIGURED";
                readonly label: "Timetable configured";
            } | {
                readonly key: "HOLIDAYS_CONFIGURED";
                readonly label: "Holidays configured";
            } | null;
            steps: {
                id: string;
                status: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                organizationId: string;
                label: string;
                key: string;
                completedAt: Date | null;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
            }[];
            isSystemUsable: boolean;
        };
    }>;
}
