const url = require("url");
const {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTaskById,
} = require("./controllers/taskController");
const { sendJson } = require("./utils");

const router = async (req, res) => {
  // Parse the pathname, the query, and :id, then call the matching controller.
  // getTasks expects (query, res). The other handlers expect (req, res).
  // Respond with Content-Type: application/json.
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (url.pathname === '/api/v1/tasks') {
    if (req.method === 'GET') {
      const query = url.searchParams.get('filterByCompleted')
      return await getTasks(query, res)

    } else if (req.method === 'POST') {
      return await addTask(req, res)
    }
  }

  const match = url.pathname.match(/^\/api\/v1\/tasks\/([^/]+)$/)
  if (match) {
    const id = match[1]
    req.params = { id }
    if (req.method === 'GET') {

      return await getTaskById(req, res)

    } else if (req.method === 'PATCH') {
      return await updateTask(req, res)

    } else if (req.method === 'DELETE') {
      return await deleteTaskById(req, res)
    }
  }

  return sendJson(res, 404, {
    message: "Route Not Found: Please use the /api/v1/tasks endpoint",
  })
};

module.exports = router;
