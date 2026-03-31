"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let StudentService = class StudentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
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
    async findAll(academicYearId, classSectionId) {
        if (academicYearId) {
            const enrollments = await this.prisma.studentEnrollment.findMany({
                where: {
                    academicYearId,
                    classSectionId: classSectionId || undefined,
                },
                include: {
                    student: { include: { guardians: true } },
                    classSection: { include: { grade: true } },
                },
                orderBy: { student: { fullName: 'asc' } },
            });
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
        return this.prisma.student.findMany({
            include: { guardians: true, enrollments: { include: { classSection: true } } },
            orderBy: { fullName: 'asc' },
        });
    }
    async findOne(id) {
        const student = await this.prisma.student.findUnique({
            where: { id },
            include: {
                guardians: true,
                enrollments: {
                    include: { academicYear: true, classSection: { include: { grade: true } } },
                    orderBy: { academicYear: { startDate: 'desc' } },
                },
                attendances: { take: 30, orderBy: { date: 'desc' } },
                invoices: { take: 10, orderBy: { createdAt: 'desc' } },
            },
        });
        if (!student) {
            throw new common_1.NotFoundException(`Student with ID ${id} not found`);
        }
        return student;
    }
    async update(id, dto) {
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
    async enroll(dto) {
        const existing = await this.prisma.studentEnrollment.findUnique({
            where: {
                studentId_academicYearId: {
                    studentId: dto.studentId,
                    academicYearId: dto.academicYearId,
                },
            },
        });
        if (existing) {
            throw new common_1.BadRequestException('Student is already enrolled in this academic year');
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
    async promote(dto) {
        return this.prisma.$transaction(async (tx) => {
            const results = [];
            for (const studentId of dto.studentIds) {
                await tx.studentEnrollment.updateMany({
                    where: {
                        studentId,
                        academicYearId: dto.fromAcademicYearId,
                    },
                    data: { status: 'PROMOTED' },
                });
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.student.delete({ where: { id } });
    }
};
exports.StudentService = StudentService;
exports.StudentService = StudentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], StudentService);
//# sourceMappingURL=student.service.js.map