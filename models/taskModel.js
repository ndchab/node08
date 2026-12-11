const { v4 } = require("uuid");
const { writeTasks, readTasks } = require("../utils");

const findAll = async () => await readTasks();

const findByCompleted = async (completed) => {
  // completed is a boolean. Return only tasks with this completed value.
  const allTasks = await readTasks()
  return allTasks.filter((task) => task.completed === completed)
};

const findById = async (id) => {
  // id is a string, the same type as task.id in the file.
  const tasks = await readTasks()
  return tasks.find((task) => task.id === id) ?? null
};

const create = async (todo) => {
  /* Create a task with a unique string id and completed: false,
     save the tasks, and return the created task. */
  const tasks = await readTasks()
  const newTask = {
    id: v4(),
    todo: JSON.parse(todo).todo,
    completed: false,
  }
  tasks.push(newTask)
  await writeTasks(tasks)
  return newTask


};

const update = async (id, task) => {
  /* Find the task, change only the fields present in task,
     save the tasks, and return the updated task. */
  const tasks = await readTasks()
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) {
    return null
  }
  const parsed = JSON.parse(task)
  const current = tasks[index];
  const updatedTask = {
    ...current,
    ...(parsed.todo !== undefined ? { todo: parsed.todo } : {}),
    ...(typeof parsed.completed === "boolean" ? { completed: parsed.completed } : {}),
    id: current.id,
  }

  tasks[index] = updatedTask
  await writeTasks(tasks)
  return updatedTask

};

const remove = async (id) => {
  /* find task, delete it from array of tasks,
  write new array of tasks into file*/
  const tasks = await readTasks()
  const index = tasks.findIndex((task) => task.id === id)

  if (index === -1) {
    return null
  }

  const [deletedTask] = tasks.splice(index, 1)
  await writeTasks(tasks)

  return deletedTask
};

module.exports = {
  findAll,
  findByCompleted,
  findById,
  create,
  update,
  remove,
};
