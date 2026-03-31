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
const auth_1 = require("./auth");
const organization_1 = require("./organization");
const branch_1 = require("./branch");
const academic_year_1 = require("./academic-year");
const student_1 = require("./student");
const attendance_1 = require("./attendance");
const invoice_1 = require("./invoice");
const asset_1 = require("./asset");
const memo_1 = require("./memo");
const guards_1 = require("./common/guards");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            jwt_1.JwtModule.register({ global: true }),
            prisma_1.PrismaModule,
            auth_1.AuthModule,
            organization_1.OrganizationModule,
            branch_1.BranchModule,
            academic_year_1.AcademicYearModule,
            student_1.StudentModule,
            attendance_1.AttendanceModule,
            invoice_1.InvoiceModule,
            asset_1.AssetModule,
            memo_1.MemoModule,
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