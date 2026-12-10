const { v4 } = require("uuid");
const { writeTasks, readTasks } = require("../utils");

const findAll = async () => await readTasks();

const findByCompleted = async (completed) => {
  // completed is a boolean. Return only tasks with this completed value.
};

const findById = async (id) => {
  // id is a string, the same type as task.id in the file.
};

const create = async (todo) => {
  /* Create a task with a unique string id and completed: false,
     save the tasks, and return the created task. */
};

const update = async (id, task) => {
  /* Find the task, change only the fields present in task,
     save the tasks, and return the updated task. */
};

const remove = async (id) => {
  /* find task, delete it from array of tasks,
  write new array of tasks into file*/
};

module.exports = {
  findAll,
  findByCompleted,
  findById,
  create,
  update,
  remove,
};
