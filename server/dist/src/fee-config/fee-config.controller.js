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
exports.FeeConfigController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const fee_config_service_1 = require("./fee-config.service");
let FeeConfigController = class FeeConfigController {
    feeConfigService;
    constructor(feeConfigService) {
        this.feeConfigService = feeConfigService;
    }
    create(dto, user) {
        return this.feeConfigService.create(dto, user.userId);
    }
    findAll(branchId) {
        return this.feeConfigService.findAll(branchId);
    }
    update(id, dto) {
        return this.feeConfigService.update(id, dto);
    }
};
exports.FeeConfigController = FeeConfigController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Roles)(client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateFeeConfigDto, Object]),
    __metadata("design:returntype", void 0)
], FeeConfigController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.Roles)(client_1.UserRole.PRINCIPAL, client_1.UserRole.ACCOUNTANT, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Query)('branchId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FeeConfigController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Roles)(client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dto_1.UpdateFeeConfigDto]),
    __metadata("design:returntype", void 0)
], FeeConfigController.prototype, "update", null);
exports.FeeConfigController = FeeConfigController = __decorate([
    (0, common_1.Controller)('fees'),
    __metadata("design:paramtypes", [fee_config_service_1.FeeConfigService])
], FeeConfigController);
//# sourceMappingURL=fee-config.controller.js.map