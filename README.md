# Node.js Practical

## REST API task

### Description

Build a TODO-list REST API with Node.js. The starter already contains the server, the file storage helpers, and the tests. Implement the routes in [router.js](./router.js), the handlers in [controllers/taskController.js](./controllers/taskController.js), and the data access in [models/taskModel.js](./models/taskModel.js).

Every response is JSON and must include the header `Content-Type: application/json`. Send the task or the list itself as the response body. Do not wrap it in another object.

A task looks like this:

```json
{
  "id": "1",
  "todo": "Do something nice for someone I care about",
  "completed": true
}
```

`id` is a string. The sample file stores ids as strings (`"1"`, `"2"`, ...), and the `:id` value from the URL is a string too. Compare them as strings. A newly created task needs its own unique string id. The `uuid` package is already installed (`const { v4 } = require("uuid")`); any other unique string is also accepted. `completed` is a boolean. A new task starts as `completed: false`.

### Endpoints

1. `GET /api/v1/tasks` returns all tasks with status `200`.
   The query parameter `filterByCompleted` narrows the list:
   - `filterByCompleted=true` returns only tasks with `completed: true`
   - `filterByCompleted=false` returns only tasks with `completed: false`
   - without this parameter, return every task

   Query values arrive as the strings `"true"` and `"false"`, not as booleans. `getTasks` receives `(query, res)`, for example `query = { filterByCompleted: "false" }`.

2. `GET /api/v1/tasks/:id` returns the task with that id and status `200`.

3. `POST /api/v1/tasks` creates a task and returns it with status `201`. The request body is `{"todo": "Task example"}`. Set `completed` to `false` and generate the `id`.

4. `PATCH /api/v1/tasks/:id` updates `todo`, `completed`, or both, and returns the updated task with status `200`. One request may change either field or both. Leave the field that was not sent unchanged, and save the result.

5. `DELETE /api/v1/tasks/:id` deletes the task and returns status `200` with:

   ```json
   { "message": "Task with id 1 was deleted" }
   ```

   The id in the message is the id from the URL.

If the URL contains `:id` and no task has that id, return status `404`:

```json
{ "message": "Task with id non-exist-id not found" }
```

There is no period at the end of these messages. Unknown paths keep the starter response: status `404` and `{ "message": "Route Not Found: Please use the /api/v1/tasks endpoint" }`.

`getPostData` from [utils.js](./utils.js) returns the raw request body as a string. Parse it before reading `todo` or `completed`.

### Where to write the code

| File | What to implement |
| --- | --- |
| [router.js](./router.js) | Match the method and the path, then call the controller. Parse the pathname, the query, and `:id`. |
| [controllers/taskController.js](./controllers/taskController.js) | Status codes, JSON bodies, and the messages above. |
| [models/taskModel.js](./models/taskModel.js) | Read and write tasks through `readTasks` and `writeTasks`. |

[server.js](./server.js) starts the process. [app.js](./app.js) creates the HTTP server. Leave both as they are.

All tasks are stored in [data/tasks.json](./data/tasks.json). [data/tasks.json.example](./data/tasks.json.example) is the same list if you need to restore the file. Do not load that file with `require("../data/tasks")`. The tests replace `fs/promises` and accept only the path string `./data/tasks.json`, so leave `tasksFilePath` in [utils.js](./utils.js) unchanged.

### How to run and test

Use Node.js 18 or newer.

```bash
npm install
npm start
```

The server listens on `http://localhost:3000` (or on `PORT` from the environment). Try the endpoints with Postman or another HTTP client.

Run the tests locally before pushing:

```bash
npm test
```

Do not modify anything in [tests](./tests/).

GitHub Actions runs `npm test` on later pushes to `main` or `master`, and on pull requests. The initial commit created by **Use this template** does not run the workflow.
