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
var DashboardService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let DashboardService = DashboardService_1 = class DashboardService {
    prisma;
    logger = new common_1.Logger(DashboardService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getStats(tenantId, role, userId) {
        const stats = {};
        const today = new Date();
        const currentMonth = today.getMonth() + 1;
        const currentDay = today.getDate();
        if (['PRINCIPAL', 'ORG_ADMIN', 'SUPER_ADMIN'].includes(role)) {
            const [totalStudents, invoices, staffCount] = await Promise.all([
                this.prisma.student.count({ where: { tenantId, deletedAt: null } }),
                this.prisma.invoice.findMany({
                    where: { tenantId, type: 'RECEIVABLE', status: { not: 'CANCELLED' } },
                    select: { amount: true, paidAmount: true, dueDate: true },
                }),
                this.prisma.user.count({ where: { tenantId, isActive: true } })
            ]);
            const totalFees = invoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0);
            const collectedFees = invoices.reduce((sum, invoice) => sum + Number(invoice.paidAmount), 0);
            const overdueInvoices = invoices.filter((invoice) => invoice.dueDate < today && invoice.paidAmount < invoice.amount).length;
            stats.totalStudents = totalStudents;
            stats.totalStaff = staffCount;
            stats.totalFees = totalFees;
            stats.collectedFees = collectedFees;
            stats.collectionRate = totalFees > 0 ? Math.round((collectedFees / totalFees) * 100) : 0;
            stats.overdueInvoices = overdueInvoices;
            stats.pendingFees = totalFees - collectedFees;
        }
        else if (role === 'ACCOUNTANT') {
            const invoices = await this.prisma.invoice.findMany({
                where: { tenantId, type: 'RECEIVABLE', status: { not: 'CANCELLED' } },
                select: { amount: true, paidAmount: true, dueDate: true },
            });
            const totalFees = invoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0);
            const collectedFees = invoices.reduce((sum, invoice) => sum + Number(invoice.paidAmount), 0);
            stats.totalFees = totalFees;
            stats.collectedFees = collectedFees;
            stats.pendingFees = totalFees - collectedFees;
        }
        else if (role === 'TEACHER') {
            const assignments = await this.prisma.teacherAssignment.findMany({
                where: { tenantId, teacherId: userId },
                include: { classSection: { include: { _count: { select: { students: true } } } } }
            });
            stats.assignedClassesCount = assignments.length;
            stats.assignedStudentsCount = assignments.reduce((acc, a) => acc + a.classSection._count.students, 0);
        }
        else if (role === 'PARENT') {
            const parentUser = await this.prisma.user.findUnique({ where: { id: userId } });
            if (parentUser && parentUser.phone) {
                const guardians = await this.prisma.guardian.findMany({
                    where: { tenantId, phone: parentUser.phone },
                    include: { student: true }
                });
                if (guardians.length > 0) {
                    const students = guardians.map(g => g.student);
                    stats.students = [];
                    for (const student of students) {
                        let hasBirthdayToday = false;
                        if (student.dateOfBirth) {
                            const dob = new Date(student.dateOfBirth);
                            hasBirthdayToday = (dob.getMonth() + 1 === currentMonth && dob.getDate() === currentDay);
                        }
                        const unpaidInvoices = await this.prisma.invoice.findMany({
                            where: {
                                tenantId,
                                studentId: student.id,
                                status: { not: 'PAID' },
                                paidAmount: { lt: this.prisma.invoice.fields.amount }
                            }
                        });
                        stats.students.push({
                            id: student.id,
                            name: student.fullName,
                            hasBirthdayToday,
                            feeDueWarning: unpaidInvoices.length > 0 ? `You have ${unpaidInvoices.length} unpaid fee dues.` : null,
                            unpaidAmount: unpaidInvoices.reduce((sum, inv) => sum + (inv.amount - inv.paidAmount), 0)
                        });
                    }
                }
            }
        }
        stats.upcomingEvents = await this.prisma.event.findMany({
            where: { tenantId, eventDate: { gte: today } },
            orderBy: { eventDate: 'asc' },
            take: 3
        });
        stats.recentMemos = await this.prisma.memo.findMany({
            where: { tenantId },
            orderBy: { createdAt: 'desc' },
            take: 5,
            select: { id: true, title: true, priority: true, createdAt: true }
        });
        return stats;
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = DashboardService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map