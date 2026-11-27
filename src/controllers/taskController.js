const taskStore = require('../data/taskStore');

function parseTaskId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateTaskPayload(body, { isCreate }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' };
  }

  const updates = {};

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0) {
      return { error: 'Title must be a non-empty string.' };
    }
    updates.title = body.title.trim();
  } else if (isCreate) {
    return { error: 'Title is required.' };
  }

  if (body.completed !== undefined) {
    if (typeof body.completed !== 'boolean') {
      return { error: 'Completed must be a boolean (true or false).' };
    }
    updates.completed = body.completed;
  } else if (isCreate) {
    updates.completed = false;
  }

  if (!isCreate && Object.keys(updates).length === 0) {
    return { error: 'Provide at least title or completed to update.' };
  }

  return { data: updates };
}

function getTasks(req, res) {
  const tasks = taskStore.getAllTasks();
  return res.status(200).json({ count: tasks.length, tasks });
}

function getTask(req, res) {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID. Must be a positive integer.' });
  }

  const task = taskStore.getTaskById(id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  return res.status(200).json({ task });
}

function createTask(req, res) {
  const { error, data } = validateTaskPayload(req.body, { isCreate: true });
  if (error) {
    return res.status(400).json({ error });
  }

  const task = taskStore.createTask(data);
  return res.status(201).json({
    message: 'Task created successfully.',
    task,
  });
}

function updateTask(req, res) {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID. Must be a positive integer.' });
  }

  const { error, data } = validateTaskPayload(req.body, { isCreate: false });
  if (error) {
    return res.status(400).json({ error });
  }

  const task = taskStore.updateTask(id, data);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  return res.status(200).json({
    message: 'Task updated successfully.',
    task,
  });
}

function deleteTask(req, res) {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID. Must be a positive integer.' });
  }

  const task = taskStore.deleteTask(id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  return res.status(200).json({
    message: 'Task deleted successfully.',
    task,
  });
}

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};

