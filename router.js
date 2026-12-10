const url = require("url");
const {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTaskById,
} = require("./controllers/taskController");

const router = (req, res) => {
  // Parse the pathname, the query, and :id, then call the matching controller.
  // getTasks expects (query, res). The other handlers expect (req, res).
  // Respond with Content-Type: application/json.

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "Route Not Found: Please use the /api/v1/tasks endpoint",
    })
  );
};

module.exports = router;
