'use client';

import { FormEvent, useEffect, useState } from 'react';

type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  location?: string;
};

const API = 'http://localhost:3000';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [location, setLocation] = useState('');

  async function loadTasks() {
    const response = await fetch(`${API}/tasks`);
    const data = await response.json();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function createTask(e: FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        description,
        priority,
        status: 'TODO',
        location,
      }),
    });

    setTitle('');
    setDescription('');
    setLocation('');

    loadTasks();
  }

  async function deleteTask(id: number) {
    await fetch(`${API}/tasks/${id}`, {
      method: 'DELETE',
    });

    loadTasks();
  }

  async function completeTask(id: number) {
    await fetch(`${API}/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: 'DONE',
      }),
    });

    loadTasks();
  }

  return (
    <main className="container">
      <h1>Task Management</h1>

      <form onSubmit={createTask} className="form">
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button type="submit">Create Task</button>
      </form>

      <section>
        <h2>My Tasks</h2>

        {tasks.length === 0 && <p>No tasks yet.</p>}

        {tasks.map((task) => (
          <article className="task" key={task.id}>
            <div>
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <small>
                {task.priority} · {task.status}
                {task.location && ` · ${task.location}`}
              </small>
            </div>

            <div className="actions">
              {task.status !== 'DONE' && (
                <button onClick={() => completeTask(task.id)}>
                  Done
                </button>
              )}

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
