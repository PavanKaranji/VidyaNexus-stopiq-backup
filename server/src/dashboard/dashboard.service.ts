import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getStats(tenantId: string, role: string, userId: string) {
    const stats: any = {};
    const today = new Date();
    const currentMonth = today.getMonth() + 1; // 1-12
    const currentDay = today.getDate(); // 1-31

    // 1. Principal / Platform Admins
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
      const overdueInvoices = invoices.filter(
        (invoice) => invoice.dueDate < today && invoice.paidAmount < invoice.amount,
      ).length;

      stats.totalStudents = totalStudents;
      stats.totalStaff = staffCount;
      stats.totalFees = totalFees;
      stats.collectedFees = collectedFees;
      stats.collectionRate = totalFees > 0 ? Math.round((collectedFees / totalFees) * 100) : 0;
      stats.overdueInvoices = overdueInvoices;
      stats.pendingFees = totalFees - collectedFees;
    }
    // 2. Accountant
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
    // 3. Teacher
    else if (role === 'TEACHER') {
      const assignments = await this.prisma.teacherAssignment.findMany({
        where: { tenantId, teacherId: userId },
        include: { classSection: { include: { _count: { select: { students: true } } } } }
      });
      
      stats.assignedClassesCount = assignments.length;
      stats.assignedStudentsCount = assignments.reduce((acc, a) => acc + a.classSection._count.students, 0);
    }
    // 4. Parent Logic (Birthdays, Upcoming Events, Fee Defaults)
    else if (role === 'PARENT') {
        const parentUser = await this.prisma.user.findUnique({ where: { id: userId } });
        if (parentUser && parentUser.phone) {
            // Find Student attached via guardian phone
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

                    // Check Fee Status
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

    // Common logic for all users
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
}
