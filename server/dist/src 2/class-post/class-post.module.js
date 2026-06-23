"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassPostModule = void 0;
const common_1 = require("@nestjs/common");
const class_post_controller_1 = require("./class-post.controller");
const class_post_service_1 = require("./class-post.service");
let ClassPostModule = class ClassPostModule {
};
exports.ClassPostModule = ClassPostModule;
exports.ClassPostModule = ClassPostModule = __decorate([
    (0, common_1.Module)({
        controllers: [class_post_controller_1.ClassPostController],
        providers: [class_post_service_1.ClassPostService]
    })
], ClassPostModule);
//# sourceMappingURL=class-post.module.js.map