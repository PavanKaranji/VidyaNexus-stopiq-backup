import { StudentService } from './student.service';
import { CreateStudentDto, EnrollStudentDto, UpdateStudentDto, PromoteStudentsDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class StudentController {
    private readonly studentService;
    constructor(studentService: StudentService);
    create(dto: CreateStudentDto): Promise<{
        enrollments: {
            id: string;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
            createdAt: Date;
            tenantId: string;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
        }[];
        guardians: {
            id: string;
            name: string;
            tenantId: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
    findAll(academicYearId?: string, classSectionId?: string, user?: CurrentUserPayload): Promise<{
        enrollment: {
            id: string;
            rollNumber: string | null;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
            classSection: {
                grade: {
                    id: string;
                    tenantId: string;
                    syllabusType: import(".prisma/client").$Enums.SyllabusType;
                    deletedAt: Date | null;
                    label: string;
                    displayOrder: number;
                };
            } & {
                id: string;
                tenantId: string;
                deletedAt: Date | null;
                createdById: string | null;
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
                classTeacherId: string | null;
            };
        };
        guardians: {
            id: string;
            name: string;
            tenantId: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }[] | ({
        enrollments: ({
            classSection: {
                id: string;
                tenantId: string;
                deletedAt: Date | null;
                createdById: string | null;
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
                classTeacherId: string | null;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
            createdAt: Date;
            tenantId: string;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
        })[];
        guardians: {
            id: string;
            name: string;
            tenantId: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    })[]>;
    findOne(id: string, user?: CurrentUserPayload): Promise<{
        enrollments: ({
            academicYear: {
                branch: {
                    id: string;
                    code: string | null;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    tenantId: string;
                    organizationId: string;
                    address: string | null;
                    city: string | null;
                    state: string | null;
                    syllabusType: import(".prisma/client").$Enums.SyllabusType;
                    isActive: boolean;
                    deletedAt: Date | null;
                };
            } & {
                id: string;
                name: string;
                tenantId: string;
                isActive: boolean;
                deletedAt: Date | null;
                branchId: string;
                startDate: Date;
                endDate: Date;
                createdById: string | null;
                updatedById: string | null;
            };
            classSection: {
                grade: {
                    id: string;
                    tenantId: string;
                    syllabusType: import(".prisma/client").$Enums.SyllabusType;
                    deletedAt: Date | null;
                    label: string;
                    displayOrder: number;
                };
            } & {
                id: string;
                tenantId: string;
                deletedAt: Date | null;
                createdById: string | null;
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
                classTeacherId: string | null;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
            createdAt: Date;
            tenantId: string;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
        })[];
        attendances: {
            id: string;
            status: import(".prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            tenantId: string;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            date: Date;
            markedById: string;
            notes: string | null;
        }[];
        invoices: {
            id: string;
            status: import(".prisma/client").$Enums.InvoiceStatus;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            academicYearId: string;
            studentId: string | null;
            invoiceNo: string;
            type: import(".prisma/client").$Enums.InvoiceType;
            amount: number;
            paidAmount: number;
            dueDate: Date;
            description: string | null;
            staffId: string | null;
            vendorId: string | null;
            assetId: string | null;
        }[];
        guardians: {
            id: string;
            name: string;
            tenantId: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
    update(id: string, dto: UpdateStudentDto): Promise<{
        guardians: {
            id: string;
            name: string;
            tenantId: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
    enroll(dto: EnrollStudentDto): Promise<{
        academicYear: {
            id: string;
            name: string;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            branchId: string;
            startDate: Date;
            endDate: Date;
            createdById: string | null;
            updatedById: string | null;
        };
        classSection: {
            grade: {
                id: string;
                tenantId: string;
                syllabusType: import(".prisma/client").$Enums.SyllabusType;
                deletedAt: Date | null;
                label: string;
                displayOrder: number;
            };
        } & {
            id: string;
            tenantId: string;
            deletedAt: Date | null;
            createdById: string | null;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
            classTeacherId: string | null;
        };
        student: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            address: string | null;
            deletedAt: Date | null;
            branchId: string | null;
            parentUserId: string | null;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.EnrollmentStatus;
        createdAt: Date;
        tenantId: string;
        academicYearId: string;
        studentId: string;
        classSectionId: string;
        rollNumber: string | null;
    }>;
    promote(dto: PromoteStudentsDto): Promise<{
        message: string;
        enrollments: any[];
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        address: string | null;
        deletedAt: Date | null;
        branchId: string | null;
        parentUserId: string | null;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
}
