export interface Task {
    id: number;
    title: string;
    description: string;
    status: 'TODO' | 'IN_PROGRESS' | 'DONE';
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: string;
    location?: string;
}
export declare class TasksService {
    private tasks;
    private nextId;
    findAll(status?: string, priority?: string): Task[];
    findOne(id: number): Task;
    create(data: Omit<Task, 'id'>): Task;
    update(id: number, data: Partial<Task>): Task;
    remove(id: number): {
        message: string;
    };
}
