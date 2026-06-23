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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const onboarding_service_1 = require("./onboarding.service");
let OnboardingController = class OnboardingController {
    onboardingService;
    constructor(onboardingService) {
        this.onboardingService = onboardingService;
    }
    initialize(dto) {
        return this.onboardingService.initializeForOrganization(dto.organizationId);
    }
    getStatus(organizationId) {
        return this.onboardingService.getStatus(organizationId);
    }
    assignCoreStaff(dto) {
        return this.onboardingService.assignCoreStaff(dto);
    }
};
exports.OnboardingController = OnboardingController;
__decorate([
    (0, common_1.Post)('seed'),
    (0, decorators_1.Roles)(client_1.UserRole.SUPER_ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.SeedOnboardingStepsDto]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "initialize", null);
__decorate([
    (0, common_1.Get)(':organizationId'),
    (0, decorators_1.Roles)(client_1.UserRole.SUPER_ADMIN, client_1.UserRole.PRINCIPAL, client_1.UserRole.ACCOUNTANT, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Param)('organizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "getStatus", null);
__decorate([
    (0, common_1.Post)('assign-core-staff'),
    (0, decorators_1.Roles)(client_1.UserRole.SUPER_ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.AssignCoreStaffDto]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "assignCoreStaff", null);
exports.OnboardingController = OnboardingController = __decorate([
    (0, common_1.Controller)('onboarding'),
    __metadata("design:paramtypes", [onboarding_service_1.OnboardingService])
], OnboardingController);
//# sourceMappingURL=onboarding.controller.js.map