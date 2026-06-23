"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassWindowModule = void 0;
const common_1 = require("@nestjs/common");
const class_window_controller_1 = require("./class-window.controller");
const class_window_service_1 = require("./class-window.service");
let ClassWindowModule = class ClassWindowModule {
};
exports.ClassWindowModule = ClassWindowModule;
exports.ClassWindowModule = ClassWindowModule = __decorate([
    (0, common_1.Module)({
        controllers: [class_window_controller_1.ClassWindowController],
        providers: [class_window_service_1.ClassWindowService],
        exports: [class_window_service_1.ClassWindowService],
    })
], ClassWindowModule);
//# sourceMappingURL=class-window.module.js.map