const fs = require("fs/promises");
// The tests match this path string exactly. Do not rewrite it.
const tasksFilePath = `./data/tasks.json`;

exports.sendJson = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json" })
  res.end(JSON.stringify(data))
}

exports.readTasks = async () => {
  const data = await fs.readFile(tasksFilePath, "utf8");
  return JSON.parse(data);
};

exports.writeTasks = async (tasks) => {
  await fs.writeFile(tasksFilePath, JSON.stringify(tasks), "utf8");
};

exports.getPostData = (req) => {
  return new Promise((resolve, reject) => {
    try {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });

      req.on("end", () => {
        resolve(body);
      });
    } catch (error) {
      reject(error);
    }
  });
};
