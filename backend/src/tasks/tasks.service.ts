import { Injectable, NotFoundException } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate?: string;
  location?: string;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(status?: string, priority?: string) {
    return this.tasks.filter((task) => {
      if (status && task.status !== status) return false;
      if (priority && task.priority !== priority) return false;
      return true;
    });
  }

  findOne(id: number) {
    const task = this.tasks.find((t) => t.id === id);

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  create(data: Omit<Task, 'id'>) {
    const task: Task = {
      id: this.nextId++,
      ...data,
    };

    this.tasks.push(task);
    return task;
  }

  update(id: number, data: Partial<Task>) {
    const task = this.findOne(id);

    Object.assign(task, data);

    return task;
  }

  remove(id: number) {
    this.findOne(id);

    this.tasks = this.tasks.filter((t) => t.id !== id);

    return {
      message: 'Task deleted',
    };
  }
}
