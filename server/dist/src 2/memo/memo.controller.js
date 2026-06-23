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
exports.MemoController = void 0;
const common_1 = require("@nestjs/common");
const memo_service_1 = require("./memo.service");
const dto_1 = require("./dto");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let MemoController = class MemoController {
    memoService;
    constructor(memoService) {
        this.memoService = memoService;
    }
    create(dto, user) {
        return this.memoService.create(dto, user.userId);
    }
    findAll(user) {
        return this.memoService.findAll(user.userId, user.role);
    }
    findOne(id) {
        return this.memoService.findOne(id);
    }
    getAcknowledgements(id) {
        return this.memoService.getAcknowledgementStatus(id);
    }
    acknowledge(id, user) {
        return this.memoService.acknowledge(id, user.userId);
    }
    remove(id) {
        return this.memoService.remove(id);
    }
};
exports.MemoController = MemoController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Roles)(client_1.UserRole.ORG_ADMIN, client_1.UserRole.PRINCIPAL, client_1.UserRole.TEACHER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateMemoDto, Object]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id/acknowledgements'),
    (0, decorators_1.Roles)(client_1.UserRole.ORG_ADMIN, client_1.UserRole.PRINCIPAL, client_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "getAcknowledgements", null);
__decorate([
    (0, common_1.Post)(':id/acknowledge'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "acknowledge", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Roles)(client_1.UserRole.ORG_ADMIN, client_1.UserRole.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MemoController.prototype, "remove", null);
exports.MemoController = MemoController = __decorate([
    (0, common_1.Controller)('memos'),
    __metadata("design:paramtypes", [memo_service_1.MemoService])
], MemoController);
//# sourceMappingURL=memo.controller.js.map