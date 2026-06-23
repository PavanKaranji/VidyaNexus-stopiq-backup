import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateStudentDto, EnrollStudentDto, UpdateStudentDto, PromoteStudentsDto } from './dto';

@Injectable()
export class StudentService {
    private readonly logger = new Logger(StudentService.name);

    constructor(private prisma: PrismaService) { }

    async create(dto: CreateStudentDto) {
        return this.prisma.student.create({
            data: {
                admissionNo: dto.admissionNo,
                fullName: dto.fullName,
                dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
                gender: dto.gender,
                bloodGroup: dto.bloodGroup,
                address: dto.address,
                guardians: dto.guardians ? {
                    create: dto.guardians,
                } : undefined,
            },
            include: { guardians: true, enrollments: true },
        });
    }

    async findAll(academicYearId?: string, classSectionId?: string, organizationId?: string) {
        if (academicYearId) {
            // Return enrolled students for the academic year
            const enrollments = await this.prisma.studentEnrollment.findMany({
                where: {
                    academicYearId,
                    classSectionId: classSectionId || undefined,
                    academicYear: organizationId ? {
                        branch: {
                            organizationId,
                        },
                    } : undefined,
                },
                include: {
                    student: { include: { guardians: true } },
                    classSection: { include: { grade: true } },
                },
                orderBy: { student: { fullName: 'asc' } },
            });
            this.logger.debug(`Fetched ${enrollments.length} student enrollments for organization ${organizationId ?? 'all'}`);
            return enrollments.map(e => ({
                ...e.student,
                enrollment: {
                    id: e.id,
                    rollNumber: e.rollNumber,
                    status: e.status,
                    classSection: e.classSection,
                },
            }));
        }

        // Return all students
        const students = await this.prisma.student.findMany({
            where: organizationId ? {
                enrollments: {
                    some: {
                        academicYear: {
                            branch: {
                                organizationId,
                            },
                        },
                    },
                },
            } : undefined,
            include: { guardians: true, enrollments: { include: { classSection: true } } },
            orderBy: { fullName: 'asc' },
        });
        this.logger.debug(`Fetched ${students.length} students for organization ${organizationId ?? 'all'}`);
        return students;
    }

    async findOne(id: string, organizationId?: string) {
        const student = await this.prisma.student.findFirst({
            where: {
                id,
                enrollments: organizationId ? {
                    some: {
                        academicYear: {
                            branch: {
                                organizationId,
                            },
                        },
                    },
                } : undefined,
            },
            include: {
                guardians: true,
                enrollments: {
                    include: {
                        academicYear: { include: { branch: true } },
                        classSection: { include: { grade: true } },
                    },
                    orderBy: { academicYear: { startDate: 'desc' } },
                },
                attendances: { take: 30, orderBy: { date: 'desc' } },
                invoices: { take: 10, orderBy: { createdAt: 'desc' } },
            },
        });
        if (!student) {
            throw new NotFoundException(`Student with ID ${id} not found`);
        }
        return student;
    }

    async update(id: string, dto: UpdateStudentDto) {
        await this.findOne(id);
        return this.prisma.student.update({
            where: { id },
            data: {
                fullName: dto.fullName,
                dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
                gender: dto.gender,
                bloodGroup: dto.bloodGroup,
                address: dto.address,
            },
            include: { guardians: true },
        });
    }

    async enroll(dto: EnrollStudentDto) {
        // Check if already enrolled in this academic year
        const existing = await this.prisma.studentEnrollment.findUnique({
            where: {
                studentId_academicYearId: {
                    studentId: dto.studentId,
                    academicYearId: dto.academicYearId,
                },
            },
        });

        if (existing) {
            throw new BadRequestException('Student is already enrolled in this academic year');
        }

        return this.prisma.studentEnrollment.create({
            data: {
                studentId: dto.studentId,
                academicYearId: dto.academicYearId,
                classSectionId: dto.classSectionId,
                rollNumber: dto.rollNumber,
            },
            include: {
                student: true,
                academicYear: true,
                classSection: { include: { grade: true } },
            },
        });
    }

    async promote(dto: PromoteStudentsDto) {
        // Use transaction for bulk promotion
        return this.prisma.$transaction(async (tx) => {
            const results: any[] = [];

            for (const studentId of dto.studentIds) {
                // Mark old enrollment as promoted
                await tx.studentEnrollment.updateMany({
                    where: {
                        studentId,
                        academicYearId: dto.fromAcademicYearId,
                    },
                    data: { status: 'PROMOTED' },
                });

                // Create new enrollment
                const enrollment = await tx.studentEnrollment.create({
                    data: {
                        studentId,
                        academicYearId: dto.toAcademicYearId,
                        classSectionId: dto.toClassSectionId,
                    },
                    include: { student: true, classSection: true },
                });

                results.push(enrollment);
            }

            return {
                message: `Successfully promoted ${results.length} students`,
                enrollments: results,
            };
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.student.delete({ where: { id } });
    }
}
