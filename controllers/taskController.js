const Task = require("../models/taskModel");
const { getPostData } = require("../utils");

// @desc   Get all tasks, or only those selected by filterByCompleted
// @route  GET /api/v1/tasks
// @route  GET /api/v1/tasks?filterByCompleted=true|false
// query.filterByCompleted is the string "true" or "false", or it is absent
const getTasks = async (query, res) => {
  // send status 200 and the tasks as JSON
};

// @desc   Get task by id
// @route  GET /api/v1/tasks/:id
// The id from the URL is a string. A missing task is status 404.
const getTaskById = async (req, res) => {
  // send status 200 and the task as JSON
};

// @desc   Create a task
// @route  POST /api/v1/tasks
const addTask = async (req, res) => {
  // send status 201 and the created task as JSON
};

// @desc   Update todo, completed, or both
// @route  PATCH /api/v1/tasks/:id
const updateTask = async (req, res) => {
  // send status 200 and the updated task as JSON
};

// @desc   Delete task by id
// @route  DELETE /api/v1/tasks/:id
const deleteTaskById = async (req, res) => {
  // send status 200 and the deleted message as JSON
};

module.exports = {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTaskById,
};
