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
exports.ClassPostController = void 0;
const common_1 = require("@nestjs/common");
const class_post_service_1 = require("./class-post.service");
const dto_1 = require("./dto");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let ClassPostController = class ClassPostController {
    classPostService;
    constructor(classPostService) {
        this.classPostService = classPostService;
    }
    create(createClassPostDto, user) {
        return this.classPostService.create(createClassPostDto, user);
    }
    findAll(classSectionId, user) {
        return this.classPostService.findAll(classSectionId, user);
    }
    remove(id, user) {
        return this.classPostService.remove(id, user);
    }
};
exports.ClassPostController = ClassPostController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Roles)(client_1.UserRole.TEACHER, client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateClassPostDto, Object]),
    __metadata("design:returntype", void 0)
], ClassPostController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('class/:classSectionId'),
    __param(0, (0, common_1.Param)('classSectionId')),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ClassPostController.prototype, "findAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Roles)(client_1.UserRole.TEACHER, client_1.UserRole.PRINCIPAL, client_1.UserRole.ORG_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ClassPostController.prototype, "remove", null);
exports.ClassPostController = ClassPostController = __decorate([
    (0, common_1.Controller)('class-posts'),
    (0, common_1.UseGuards)(guards_1.JwtAuthGuard, guards_1.TenantGuard),
    __metadata("design:paramtypes", [class_post_service_1.ClassPostService])
], ClassPostController);
//# sourceMappingURL=class-post.controller.js.map