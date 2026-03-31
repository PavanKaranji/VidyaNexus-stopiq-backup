import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { MarkAttendanceDto, BulkAttendanceDto } from './dto';
import { AttendanceStatus } from '@prisma/client';

@Injectable()
export class AttendanceService {
    constructor(private prisma: PrismaService) { }

    async markAttendance(dto: MarkAttendanceDto, markedById: string) {
        // Validate academic year is active
        const academicYear = await this.prisma.academicYear.findUnique({
            where: { id: dto.academicYearId },
        });

        if (!academicYear?.isActive) {
            throw new BadRequestException('Cannot mark attendance for inactive academic year');
        }

        // Upsert - create or update attendance
        return this.prisma.attendance.upsert({
            where: {
                studentId_date: {
                    studentId: dto.studentId,
                    date: new Date(dto.date),
                },
            },
            update: {
                status: dto.status as AttendanceStatus,
                notes: dto.notes,
                markedById,
            },
            create: {
                studentId: dto.studentId,
                academicYearId: dto.academicYearId,
                classSectionId: dto.classSectionId,
                date: new Date(dto.date),
                status: dto.status as AttendanceStatus,
                notes: dto.notes,
                markedById,
            },
            include: { student: true },
        });
    }

    async markBulkAttendance(dto: BulkAttendanceDto, markedById: string) {
        // Validate academic year is active
        const academicYear = await this.prisma.academicYear.findUnique({
            where: { id: dto.academicYearId },
        });

        if (!academicYear?.isActive) {
            throw new BadRequestException('Cannot mark attendance for inactive academic year');
        }

        // Use transaction for bulk operation
        return this.prisma.$transaction(async (tx) => {
            const results: any[] = [];

            for (const record of dto.records) {
                const attendance = await tx.attendance.upsert({
                    where: {
                        studentId_date: {
                            studentId: record.studentId,
                            date: new Date(dto.date),
                        },
                    },
                    update: {
                        status: record.status as AttendanceStatus,
                        markedById,
                    },
                    create: {
                        studentId: record.studentId,
                        academicYearId: dto.academicYearId,
                        classSectionId: dto.classSectionId,
                        date: new Date(dto.date),
                        status: record.status as AttendanceStatus,
                        markedById,
                    },
                });
                results.push(attendance);
            }

            return {
                message: `Marked attendance for ${results.length} students`,
                count: results.length,
            };
        });
    }

    async findByDate(academicYearId: string, classSectionId: string, date: string) {
        return this.prisma.attendance.findMany({
            where: {
                academicYearId,
                classSectionId,
                date: new Date(date),
            },
            include: { student: true },
            orderBy: { student: { fullName: 'asc' } },
        });
    }

    async findByStudent(studentId: string, academicYearId?: string) {
        return this.prisma.attendance.findMany({
            where: {
                studentId,
                academicYearId: academicYearId || undefined,
            },
            orderBy: { date: 'desc' },
            take: 60,
        });
    }

    async getAttendanceSummary(studentId: string, academicYearId: string) {
        const records = await this.prisma.attendance.groupBy({
            by: ['status'],
            where: { studentId, academicYearId },
            _count: { status: true },
        });

        const summary = {
            present: 0,
            absent: 0,
            total: 0,
            percentage: 0,
        };

        records.forEach(r => {
            if (r.status === 'PRESENT') summary.present = r._count.status;
            if (r.status === 'ABSENT') summary.absent = r._count.status;
            summary.total += r._count.status;
        });

        summary.percentage = summary.total > 0
            ? Math.round((summary.present / summary.total) * 100)
            : 0;

        return summary;
    }
}
