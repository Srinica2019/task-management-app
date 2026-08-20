"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
let TasksService = class TasksService {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }
    findAll(status, priority) {
        return this.tasks.filter((task) => {
            if (status && task.status !== status)
                return false;
            if (priority && task.priority !== priority)
                return false;
            return true;
        });
    }
    findOne(id) {
        const task = this.tasks.find((t) => t.id === id);
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        return task;
    }
    create(data) {
        const task = {
            id: this.nextId++,
            ...data,
        };
        this.tasks.push(task);
        return task;
    }
    update(id, data) {
        const task = this.findOne(id);
        Object.assign(task, data);
        return task;
    }
    remove(id) {
        this.findOne(id);
        this.tasks = this.tasks.filter((t) => t.id !== id);
        return {
            message: 'Task deleted',
        };
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)()
], TasksService);
//# sourceMappingURL=tasks.service.js.map