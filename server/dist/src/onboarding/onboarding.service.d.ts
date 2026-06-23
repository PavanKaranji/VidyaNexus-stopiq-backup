import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma';
import { AssignCoreStaffDto } from './dto';
import { type OnboardingStepKey } from './constants';
export declare class OnboardingService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    initializeForOrganization(organizationId: string): Promise<{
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
            metadata: Prisma.JsonValue | null;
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
            metadata: Prisma.JsonValue | null;
        }[];
        isSystemUsable: boolean;
    }>;
    ensureStepReady(organizationId: string, targetKey: OnboardingStepKey): Promise<void>;
    markStepCompleted(organizationId: string, key: OnboardingStepKey, metadata?: Record<string, unknown>): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        organizationId: string;
        label: string;
        key: string;
        completedAt: Date | null;
        metadata: Prisma.JsonValue | null;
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
                metadata: Prisma.JsonValue | null;
            }[];
            isSystemUsable: boolean;
        };
    }>;
    private upsertProvisionedUser;
}
