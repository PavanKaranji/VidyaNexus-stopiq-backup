"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const jwt_1 = require("@nestjs/jwt");
const prisma_1 = require("./prisma");
const firebase_1 = require("./firebase");
const auth_1 = require("./auth");
const onboarding_1 = require("./onboarding");
const organization_1 = require("./organization");
const branch_1 = require("./branch");
const academic_year_1 = require("./academic-year");
const classes_1 = require("./classes");
const student_1 = require("./student");
const attendance_1 = require("./attendance");
const invoice_1 = require("./invoice");
const fee_config_1 = require("./fee-config");
const timetable_1 = require("./timetable");
const holiday_1 = require("./holiday");
const class_window_1 = require("./class-window");
const asset_1 = require("./asset");
const memo_1 = require("./memo");
const dashboard_module_1 = require("./dashboard/dashboard.module");
const guards_1 = require("./common/guards");
const assignment_module_1 = require("./assignment/assignment.module");
const mark_module_1 = require("./mark/mark.module");
const class_post_module_1 = require("./class-post/class-post.module");
const announcement_module_1 = require("./announcement/announcement.module");
const event_module_1 = require("./event/event.module");
const leave_request_module_1 = require("./leave-request/leave-request.module");
const notification_module_1 = require("./notification/notification.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            jwt_1.JwtModule.register({ global: true }),
            prisma_1.PrismaModule,
            firebase_1.FirebaseModule,
            auth_1.AuthModule,
            onboarding_1.OnboardingModule,
            organization_1.OrganizationModule,
            branch_1.BranchModule,
            academic_year_1.AcademicYearModule,
            classes_1.ClassesModule,
            student_1.StudentModule,
            attendance_1.AttendanceModule,
            invoice_1.InvoiceModule,
            fee_config_1.FeeConfigModule,
            timetable_1.TimetableModule,
            holiday_1.HolidayModule,
            class_window_1.ClassWindowModule,
            asset_1.AssetModule,
            memo_1.MemoModule,
            dashboard_module_1.DashboardModule,
            assignment_module_1.AssignmentModule,
            mark_module_1.MarkModule,
            class_post_module_1.ClassPostModule,
            announcement_module_1.AnnouncementModule,
            event_module_1.EventModule,
            leave_request_module_1.LeaveRequestModule,
            notification_module_1.NotificationModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: guards_1.JwtAuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: guards_1.RolesGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map