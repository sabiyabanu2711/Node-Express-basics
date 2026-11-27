import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import taskStore from '../src/data/taskStore.js';

const { resetTasks } = taskStore;

describe('Tasks CRUD API', () => {
  beforeEach(() => {
    resetTasks();
  });

  it('GET /api/tasks returns all tasks', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body.count).toBe(2);
    expect(response.body.tasks).toHaveLength(2);
  });

  it('GET /api/tasks/:id returns a single task when it exists', async () => {
    const response = await request(app).get('/api/tasks/1');

    expect(response.status).toBe(200);
    expect(response.body.task.id).toBe(1);
    expect(response.body.task.title).toBe('Learn Node.js and Express basics');
  });

  it('GET /api/tasks/:id returns 404 when the task does not exist', async () => {
    const response = await request(app).get('/api/tasks/999');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Task not found.');
  });

  it('GET /api/tasks/:id returns 400 when the task ID is invalid', async () => {
    const response = await request(app).get('/api/tasks/abc');

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid task ID. Must be a positive integer.');
  });

  it('POST /api/tasks creates a new task with valid input', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Write unit tests', completed: false });

    expect(response.status).toBe(201);
    expect(response.body.task.id).toBe(3);
    expect(response.body.task.title).toBe('Write unit tests');
    expect(response.body.task.completed).toBe(false);
  });

  it('POST /api/tasks returns 400 when title is missing', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ completed: false });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Title is required.');
  });

  it('PUT /api/tasks/:id updates an existing task', async () => {
    const response = await request(app)
      .put('/api/tasks/2')
      .send({ title: 'Build and test CRUD API', completed: true });

    expect(response.status).toBe(200);
    expect(response.body.task.id).toBe(2);
    expect(response.body.task.title).toBe('Build and test CRUD API');
    expect(response.body.task.completed).toBe(true);
  });

  it('PUT /api/tasks/:id returns 404 when updating a missing task', async () => {
    const response = await request(app)
      .put('/api/tasks/999')
      .send({ completed: true });

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Task not found.');
  });

  it('DELETE /api/tasks/:id removes an existing task', async () => {
    const response = await request(app).delete('/api/tasks/1');

    expect(response.status).toBe(200);
    expect(response.body.task.id).toBe(1);

    const checkResponse = await request(app).get('/api/tasks/1');
    expect(checkResponse.status).toBe(404);
  });

  it('DELETE /api/tasks/:id returns 404 when deleting a missing task', async () => {
    const response = await request(app).delete('/api/tasks/999');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Task not found.');
  });
});
