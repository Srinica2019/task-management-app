import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(status?: string, priority?: string): import("./tasks.service").Task[];
    findOne(id: string): import("./tasks.service").Task;
    create(body: any): import("./tasks.service").Task;
    update(id: string, body: any): import("./tasks.service").Task;
    remove(id: string): {
        message: string;
    };
}
