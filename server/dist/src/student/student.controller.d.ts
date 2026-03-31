import { StudentService } from './student.service';
import { CreateStudentDto, EnrollStudentDto, UpdateStudentDto, PromoteStudentsDto } from './dto';
export declare class StudentController {
    private readonly studentService;
    constructor(studentService: StudentService);
    create(dto: CreateStudentDto): Promise<{
        enrollments: {
            id: string;
            createdAt: Date;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
        }[];
        guardians: {
            id: string;
            name: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
    findAll(academicYearId?: string, classSectionId?: string): Promise<{
        enrollment: {
            id: string;
            rollNumber: string | null;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
            classSection: {
                grade: {
                    id: string;
                    syllabusType: import(".prisma/client").$Enums.SyllabusType;
                    label: string;
                    displayOrder: number;
                };
            } & {
                id: string;
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
            };
        };
        guardians: {
            id: string;
            name: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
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
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
            };
        } & {
            id: string;
            createdAt: Date;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
        })[];
        guardians: {
            id: string;
            name: string;
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    })[]>;
    findOne(id: string): Promise<{
        enrollments: ({
            academicYear: {
                id: string;
                name: string;
                branchId: string;
                startDate: Date;
                endDate: Date;
                isActive: boolean;
            };
            classSection: {
                grade: {
                    id: string;
                    syllabusType: import(".prisma/client").$Enums.SyllabusType;
                    label: string;
                    displayOrder: number;
                };
            } & {
                id: string;
                academicYearId: string;
                gradeId: string;
                section: string;
                classCode: string;
            };
        } & {
            id: string;
            createdAt: Date;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            rollNumber: string | null;
            status: import(".prisma/client").$Enums.EnrollmentStatus;
        })[];
        attendances: {
            id: string;
            createdAt: Date;
            academicYearId: string;
            studentId: string;
            classSectionId: string;
            status: import(".prisma/client").$Enums.AttendanceStatus;
            date: Date;
            markedById: string;
            notes: string | null;
        }[];
        invoices: {
            id: string;
            createdAt: Date;
            academicYearId: string;
            updatedAt: Date;
            studentId: string | null;
            status: import(".prisma/client").$Enums.InvoiceStatus;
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
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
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
            phone: string;
            email: string | null;
            studentId: string;
            relationship: string;
            isEmergency: boolean;
        }[];
    } & {
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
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
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        };
        classSection: {
            grade: {
                id: string;
                syllabusType: import(".prisma/client").$Enums.SyllabusType;
                label: string;
                displayOrder: number;
            };
        } & {
            id: string;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
        };
        student: {
            id: string;
            createdAt: Date;
            address: string | null;
            updatedAt: Date;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        studentId: string;
        classSectionId: string;
        rollNumber: string | null;
        status: import(".prisma/client").$Enums.EnrollmentStatus;
    }>;
    promote(dto: PromoteStudentsDto): Promise<{
        message: string;
        enrollments: any[];
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        address: string | null;
        updatedAt: Date;
        admissionNo: string;
        fullName: string;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        photoUrl: string | null;
    }>;
}
