const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Learn Node.js and Express basics',
    completed: true,
    createdAt: '2026-11-27T05:00:00.000Z',
  },
  {
    id: 2,
    title: 'Build 5 CRUD endpoints and test in Postman',
    completed: false,
    createdAt: '2026-11-27T05:05:00.000Z',
  },
];

let tasks = [];
let nextId = 1;

/**
 * Resets the in-memory store back to the initial seed tasks.
 */
function resetTasks() {
  tasks = INITIAL_TASKS.map((task) => ({ ...task }));
  nextId = INITIAL_TASKS.length + 1;
}

resetTasks();

/**
 * Returns copies of all tasks.
 */
function getAllTasks() {
  return tasks.map((task) => ({ ...task }));
}

/**
 * Finds a task by its numeric ID.
 */
function getTaskById(id) {
  const task = tasks.find((item) => item.id === id);
  return task ? { ...task } : null;
}

/**
 * Creates and stores a new task.
 */
function createTask({ title, completed = false }) {
  const newTask = {
    id: nextId++,
    title,
    completed,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  return { ...newTask };
}

/**
 * Updates an existing task by ID. Returns null if not found.
 */
function updateTask(id, updates) {
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const updatedTask = {
    ...tasks[index],
    ...updates,
  };

  tasks[index] = updatedTask;
  return { ...updatedTask };
}

/**
 * Deletes a task by ID. Returns the deleted task, or null if not found.
 */
function deleteTask(id) {
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const [deletedTask] = tasks.splice(index, 1);
  return { ...deletedTask };
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  resetTasks,
};

