const { getPostData, sendJson } = require("../utils");
const { findAll, findById, remove, create, update, findByCompleted } = require("../models/taskModel");



// @desc   Get all tasks, or only those selected by filterByCompleted
// @route  GET /api/v1/tasks
// @route  GET /api/v1/tasks?filterByCompleted=true|false
// query.filterByCompleted is the string "true" or "false", or it is absent
const getTasks = async (query, res) => {
  // send status 200 and the tasks as JSON

  let tasks
  if (query) {
    tasks = await findByCompleted(query === 'true')
  } else {
    tasks = await findAll()
  }
  return sendJson(res, 200, tasks)
};

// @desc   Get task by id
// @route  GET /api/v1/tasks/:id
// The id from the URL is a string. A missing task is status 404.
const getTaskById = async (req, res) => {
  // send status 200 and the task as JSON
  const { id } = req.params
  const task = await findById(id)
  if (!task) return sendJson(res, 404, { message: `Task with id ${id} not found` })
  return sendJson(res, 200, task)

};

// @desc   Create a task
// @route  POST /api/v1/tasks
const addTask = async (req, res) => {
  // send status 201 and the created task as JSON
  const data = await getPostData(req)
  const created = await create(data)
  return sendJson(res, 201, created)

};

// @desc   Update todo, completed, or both
// @route  PATCH /api/v1/tasks/:id
const updateTask = async (req, res) => {
  // send status 200 and the updated task as JSON
  const data = await getPostData(req)

  const { id } = req.params
  const updatedTask = await update(id, data)
  if (!updatedTask) return sendJson(res, 404, { message: `Task with id ${id} not found` })

  return sendJson(res, 200, updatedTask)

};

// @desc   Delete task by id
// @route  DELETE /api/v1/tasks/:id
const deleteTaskById = async (req, res) => {
  const { id } = req.params
  const task = await remove(id)

  if (!task) return sendJson(res, 404, { message: 'Task with id non-exist-id not found' })
  return sendJson(res, 200, { message: `Task with id ${id} was deleted` })

  // send status 200 and the deleted message as JSON
};

module.exports = {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTaskById,
};
