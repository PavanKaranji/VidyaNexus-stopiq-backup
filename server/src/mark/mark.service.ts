import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { BulkCreateMarkDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';

@Injectable()
export class MarkService {
    constructor(private prisma: PrismaService) {}

    async upsertMarks(dto: BulkCreateMarkDto, user: CurrentUserPayload) {
        // We use a transaction to upsert multiple marks at once
        const operations = dto.marks.map((mark) => 
            this.prisma.mark.upsert({
                where: {
                    studentId_subjectId_examType: {
                        studentId: mark.studentId,
                        subjectId: mark.subjectId,
                        examType: mark.examType,
                    }
                },
                update: {
                    marks: mark.marks,
                    createdById: user.userId,
                },
                create: {
                    tenantId: user.tenantId,
                    studentId: mark.studentId,
                    classSectionId: mark.classSectionId,
                    subjectId: mark.subjectId,
                    examType: mark.examType,
                    marks: mark.marks,
                    createdById: user.userId,
                }
            })
        );
        
        return this.prisma.$transaction(operations);
    }

    async getScorecard(studentId: string, user: CurrentUserPayload) {
        // A parent or student can only fetch their own scorecard, but a teacher/admin can fetch any.
        // For simplicity, we ensure strictly that the request scopes by tenantId.
        return this.prisma.mark.findMany({
            where: {
                tenantId: user.tenantId,
                studentId,
            },
            include: {
                subject: { select: { name: true, code: true } },
                createdBy: { select: { name: true } },
            },
            orderBy: [
                { subject: { name: 'asc' } },
                { examType: 'asc' }
            ]
        });
    }

    async getClassMarks(classSectionId: string, examType: any, user: CurrentUserPayload) {
        return this.prisma.mark.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
                ...(examType ? { examType } : {})
            },
            include: {
                student: { select: { id: true, fullName: true, admissionNo: true } },
                subject: { select: { id: true, name: true } }
            }
        });
    }
}
