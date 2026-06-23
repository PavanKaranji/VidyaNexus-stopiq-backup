"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting comprehensive database seeding...\n');
    const org = await prisma.organization.upsert({
        where: { code: 'VIDYANEXUS' },
        update: {},
        create: {
            name: 'Vidya Nexus Schools',
            code: 'VIDYANEXUS',
        },
    });
    console.log('✅ Organization:', org.name);
    const branch = await prisma.branch.upsert({
        where: { id: 'main-branch-001' },
        update: {},
        create: {
            id: 'main-branch-001',
            organizationId: org.id,
            name: 'Vidya Nexus Main Campus',
            address: '123 Education Street, Bangalore, Karnataka 560001',
            syllabusType: client_1.SyllabusType.CBSE,
        },
    });
    console.log('✅ Branch:', branch.name);
    const academicYear = await prisma.academicYear.upsert({
        where: {
            branchId_name: {
                branchId: branch.id,
                name: '2025-26',
            },
        },
        update: { isActive: true },
        create: {
            branchId: branch.id,
            name: '2025-26',
            startDate: new Date('2025-04-01'),
            endDate: new Date('2026-03-31'),
            isActive: true,
        },
    });
    console.log('✅ Academic Year:', academicYear.name);
    const gradeLabels = ['Nursery', 'LKG', 'UKG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];
    const grades = [];
    for (let i = 0; i < gradeLabels.length; i++) {
        const grade = await prisma.grade.upsert({
            where: { id: `grade-${i + 1}` },
            update: {},
            create: { id: `grade-${i + 1}`, syllabusType: client_1.SyllabusType.CBSE, label: gradeLabels[i], displayOrder: i + 1 },
        });
        grades.push(grade);
    }
    console.log('✅ Grades created:', grades.length);
    const classSections = [];
    for (let i = 0; i < grades.length; i++) {
        for (const section of ['A', 'B']) {
            const cs = await prisma.classSection.upsert({
                where: { id: `class-${i + 1}${section.toLowerCase()}` },
                update: {},
                create: {
                    id: `class-${i + 1}${section.toLowerCase()}`,
                    academicYearId: academicYear.id,
                    gradeId: grades[i].id,
                    section,
                    classCode: `${gradeLabels[i].replace('Grade ', '')}-${section}`,
                },
            });
            classSections.push(cs);
        }
    }
    console.log('✅ Class Sections created:', classSections.length);
    const usersData = [
        { email: 'admin@vidyanexus.com', name: 'Super Admin', role: client_1.UserRole.SUPER_ADMIN, password: 'admin123' },
        { email: 'principal@vidyanexus.com', name: 'Dr. Ramesh Kumar', role: client_1.UserRole.PRINCIPAL, password: 'principal123' },
        { email: 'teacher@vidyanexus.com', name: 'Priya Sharma', role: client_1.UserRole.TEACHER, password: 'teacher123' },
        { email: 'teacher2@vidyanexus.com', name: 'Rajiv Menon', role: client_1.UserRole.TEACHER, password: 'teacher123' },
        { email: 'accountant@vidyanexus.com', name: 'Suresh Reddy', role: client_1.UserRole.ACCOUNTANT, password: 'accountant123' },
        { email: 'librarian@vidyanexus.com', name: 'Lakshmi Devi', role: client_1.UserRole.LIBRARIAN, password: 'librarian123' },
    ];
    const createdUsers = [];
    for (let i = 0; i < usersData.length; i++) {
        const u = usersData[i];
        const hash = await bcrypt.hash(u.password, 10);
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: { passwordHash: hash },
            create: {
                primaryBranchId: branch.id,
                name: u.name,
                email: u.email,
                phone: `+91987654${String(i).padStart(4, '0')}`,
                passwordHash: hash,
                role: u.role,
            },
        });
        createdUsers.push(user);
    }
    console.log('✅ Users created:', createdUsers.length);
    const studentNames = [
        'Arjun Kumar', 'Meera Patel', 'Rohan Singh', 'Priya Nair', 'Aditya Verma',
        'Kavya Sharma', 'Rahul Gupta', 'Ananya Reddy', 'Vikram Joshi', 'Sneha Iyer',
        'Aryan Kapoor', 'Divya Menon', 'Karan Malhotra', 'Ishita Das', 'Amit Saxena',
        'Riya Pillai', 'Varun Nair', 'Shreya Hegde', 'Nikhil Rao', 'Pooja Srinivasan',
        'Aakash Bhat', 'Tanvi Kulkarni', 'Siddharth Jain', 'Nisha Mishra', 'Gaurav Pandey',
        'Aarti Sharma', 'Manish Kumar', 'Deepika Agarwal', 'Sanjay Yadav', 'Pallavi Mukherjee',
        'Ritesh Bansal', 'Komal Thakur', 'Abhishek Dutta', 'Simran Kaur', 'Prakash Rajan',
        'Neha Chopra', 'Vivek Tiwari', 'Megha Gupta', 'Ajay Krishnan', 'Swati Bakshi',
    ];
    const students = [];
    for (let i = 0; i < studentNames.length; i++) {
        const student = await prisma.student.upsert({
            where: { admissionNo: `VN2025${String(i + 1).padStart(3, '0')}` },
            update: {},
            create: {
                admissionNo: `VN2025${String(i + 1).padStart(3, '0')}`,
                fullName: studentNames[i],
                dateOfBirth: new Date(2015 + Math.floor(i / 10), (i * 3) % 12, (i % 28) + 1),
                gender: i % 2 === 0 ? 'Male' : 'Female',
                bloodGroup: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'][i % 6],
            },
        });
        students.push(student);
    }
    console.log('✅ Students created:', students.length);
    for (let i = 0; i < students.length; i++) {
        const classSection = classSections[i % classSections.length];
        await prisma.studentEnrollment.upsert({
            where: {
                studentId_academicYearId: {
                    studentId: students[i].id,
                    academicYearId: academicYear.id,
                },
            },
            update: {},
            create: {
                studentId: students[i].id,
                academicYearId: academicYear.id,
                classSectionId: classSection.id,
                rollNumber: String((i % 25) + 1).padStart(2, '0'),
            },
        });
    }
    console.log('✅ Student enrollments created');
    for (let i = 0; i < 10; i++) {
        await prisma.guardian.upsert({
            where: { id: `guardian-${i + 1}` },
            update: {},
            create: {
                id: `guardian-${i + 1}`,
                studentId: students[i].id,
                name: `Parent of ${students[i].fullName}`,
                relationship: i % 2 === 0 ? 'Father' : 'Mother',
                phone: `+91987654${String(i + 100).padStart(4, '0')}`,
                email: `parent${i + 1}@example.com`,
            },
        });
    }
    console.log('✅ Guardians created: 10');
    for (let i = 0; i < 30; i++) {
        const student = students[i % students.length];
        const amount = [15000, 20000, 25000, 30000][i % 4];
        const paid = i % 3 === 1 ? amount : i % 3 === 2 ? 0 : amount / 2;
        await prisma.invoice.upsert({
            where: { invoiceNo: `INV-2025-${String(i + 1).padStart(4, '0')}` },
            update: {},
            create: {
                invoiceNo: `INV-2025-${String(i + 1).padStart(4, '0')}`,
                academicYearId: academicYear.id,
                type: client_1.InvoiceType.RECEIVABLE,
                amount,
                paidAmount: paid,
                dueDate: new Date(2025, 4 + (i % 8), 15),
                description: ['Term 1 Fees', 'Term 2 Fees', 'Annual Fees', 'Transport Fees'][i % 4],
                studentId: student.id,
            },
        });
    }
    console.log('✅ Invoices created: 30');
    const categories = [];
    const catData = [
        { name: 'Library Books', type: 'LIBRARY' },
        { name: 'Lab Equipment', type: 'LAB' },
        { name: 'Computers', type: 'GENERAL' },
        { name: 'Furniture', type: 'GENERAL' },
    ];
    for (const c of catData) {
        const cat = await prisma.assetCategory.upsert({
            where: { name: c.name },
            update: {},
            create: c,
        });
        categories.push(cat);
    }
    console.log('✅ Asset categories created:', categories.length);
    const assetData = [
        { name: 'NCERT Mathematics', cat: 'Library Books', cost: 250 },
        { name: 'NCERT Science', cat: 'Library Books', cost: 280 },
        { name: 'Microscope', cat: 'Lab Equipment', cost: 8000 },
        { name: 'Dell Laptop', cat: 'Computers', cost: 65000 },
        { name: 'Student Desk', cat: 'Furniture', cost: 3500 },
    ];
    for (let i = 0; i < assetData.length; i++) {
        const cat = categories.find((c) => c.name === assetData[i].cat);
        await prisma.asset.upsert({
            where: { assetCode: `ASSET-${String(i + 1).padStart(4, '0')}` },
            update: {},
            create: {
                assetCode: `ASSET-${String(i + 1).padStart(4, '0')}`,
                branchId: branch.id,
                categoryId: cat.id,
                name: assetData[i].name,
                purchaseCost: assetData[i].cost,
                currentValue: assetData[i].cost * 0.8,
            },
        });
    }
    console.log('✅ Assets created:', assetData.length);
    const memoData = [
        { title: 'Annual Day Celebration', content: 'Annual Day on January 26th.', priority: 'HIGH' },
        { title: 'Parent-Teacher Meeting', content: 'PTM scheduled for February 5th.', priority: 'NORMAL' },
        { title: 'Fee Payment Reminder', content: 'Clear pending fees before month end.', priority: 'NORMAL' },
    ];
    for (let i = 0; i < memoData.length; i++) {
        await prisma.memo.upsert({
            where: { id: `memo-${i + 1}` },
            update: {},
            create: {
                id: `memo-${i + 1}`,
                senderId: createdUsers[0].id,
                title: memoData[i].title,
                content: memoData[i].content,
                priority: memoData[i].priority,
            },
        });
    }
    console.log('✅ Memos created:', memoData.length);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const teacherUser = createdUsers.find((u) => u.role === client_1.UserRole.TEACHER);
    for (let i = 0; i < 20; i++) {
        await prisma.attendance.upsert({
            where: {
                studentId_date: {
                    studentId: students[i].id,
                    date: today,
                },
            },
            update: {},
            create: {
                studentId: students[i].id,
                academicYearId: academicYear.id,
                classSectionId: classSections[i % classSections.length].id,
                date: today,
                status: i % 5 === 0 ? client_1.AttendanceStatus.ABSENT : client_1.AttendanceStatus.PRESENT,
                markedById: teacherUser.id,
            },
        });
    }
    console.log('✅ Attendance records: 20');
    console.log('\n🎉 Seed completed!\n');
    console.log('📋 Credentials: admin@vidyanexus.com / admin123');
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map