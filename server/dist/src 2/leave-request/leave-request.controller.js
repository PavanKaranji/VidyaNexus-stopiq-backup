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
exports.LeaveRequestController = void 0;
const common_1 = require("@nestjs/common");
const leave_request_service_1 = require("./leave-request.service");
const dto_1 = require("./dto");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let LeaveRequestController = class LeaveRequestController {
    leaveRequestService;
    constructor(leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }
    create(createLeaveRequestDto, user) {
        return this.leaveRequestService.create(createLeaveRequestDto, user);
    }
    findAllForUser(user) {
        return this.leaveRequestService.findAllForUser(user);
    }
    findAllForTenant(user) {
        return this.leaveRequestService.findAllForTenant(user);
    }
    updateStatus(id, updateLeaveStatusDto, user) {
        return this.leaveRequestService.updateStatus(id, updateLeaveStatusDto, user);
    }
};
exports.LeaveRequestController = LeaveRequestController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateLeaveRequestDto, Object]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "findAllForUser", null);
__decorate([
    (0, common_1.Get)('all'),
    (0, decorators_1.Roles)(client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "findAllForTenant", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, decorators_1.Roles)(client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dto_1.UpdateLeaveStatusDto, Object]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "updateStatus", null);
exports.LeaveRequestController = LeaveRequestController = __decorate([
    (0, common_1.Controller)('leave-requests'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard, guards_1.TenantGuard),
    __metadata("design:paramtypes", [leave_request_service_1.LeaveRequestService])
], LeaveRequestController);
//# sourceMappingURL=leave-request.controller.js.map