const request = require("supertest");
jest.mock("fs/promises");
const fs = require("fs/promises");

let app = require("../app");
const tasksFilePath = `./data/tasks.json`;

let mockTasks;

const expectJson = (response, statusCode) => {
  expect(response.statusCode).toBe(statusCode);
  expect(response.headers["content-type"]).toMatch(/application\/json/);
};

fs.readFile.mockImplementation(
  jest.fn((filePath) => {
    if (filePath === tasksFilePath) {
      return Promise.resolve(JSON.stringify(mockTasks));
    }
  })
);

fs.writeFile.mockImplementation(
  jest.fn((filePath, newTasks) => {
    if (filePath === tasksFilePath) {
      mockTasks = JSON.parse(newTasks);
      return Promise.resolve();
    }
  })
);

const sampleTasks = () => [
  {
    id: "1",
    todo: "Done task",
    completed: true,
  },
  {
    id: "2",
    todo: "Open task",
    completed: false,
  },
];

describe("GET /api/v1/tasks", () => {
  it("responds with 200 and every task when the filter is omitted", async () => {
    mockTasks = sampleTasks();
    const response = await request(app).get("/api/v1/tasks");
    expectJson(response, 200);
    expect(response.body).toEqual(sampleTasks());
  });

  it("returns only completed tasks when filterByCompleted=true", async () => {
    mockTasks = sampleTasks();
    const response = await request(app).get(
      "/api/v1/tasks?filterByCompleted=true"
    );
    expectJson(response, 200);
    expect(response.body).toEqual([sampleTasks()[0]]);
  });

  it("returns only incomplete tasks when filterByCompleted=false", async () => {
    mockTasks = sampleTasks();
    const response = await request(app).get(
      "/api/v1/tasks?filterByCompleted=false"
    );
    expectJson(response, 200);
    expect(response.body).toEqual([sampleTasks()[1]]);
  });
});

describe("GET /api/v1/tasks/{id}", () => {
  it("responds with 200 and the task", async () => {
    mockTasks = sampleTasks();
    const response = await request(app).get("/api/v1/tasks/1");
    expectJson(response, 200);
    expect(response.body).toEqual(sampleTasks()[0]);
  });

  it("returns 404 when the id does not exist", async () => {
    mockTasks = sampleTasks();
    const response = await request(app).get("/api/v1/tasks/non-exist-id");
    expectJson(response, 404);
    expect(response.body.message).toBe("Task with id non-exist-id not found");
  });
});

describe("POST /api/v1/tasks", () => {
  const newTask = { todo: "New task" };

  it("creates and returns the new task", async () => {
    mockTasks = [];
    const response = await request(app).post("/api/v1/tasks").send(newTask);
    expectJson(response, 201);
    expect(response.body.id).toEqual(expect.any(String));
    expect(response.body.id.length).toBeGreaterThan(0);
    expect(response.body.todo).toBe("New task");
    expect(response.body.completed).toBe(false);
  });

  it("returns the created task in the list of all tasks", async () => {
    mockTasks = [];
    const created = await request(app).post("/api/v1/tasks").send(newTask);
    const response = await request(app).get("/api/v1/tasks");
    expectJson(response, 200);
    expect(response.body).toEqual([
      {
        todo: newTask.todo,
        id: created.body.id,
        completed: false,
      },
    ]);
  });

  it("returns the created task by its id", async () => {
    mockTasks = [];
    const created = await request(app).post("/api/v1/tasks").send(newTask);
    const response = await request(app).get(`/api/v1/tasks/${created.body.id}`);
    expectJson(response, 200);
    expect(response.body).toEqual({
      todo: newTask.todo,
      id: created.body.id,
      completed: false,
    });
  });
});

describe("PATCH /api/v1/tasks/{id}", () => {
  it("updates todo and completed and saves the task", async () => {
    mockTasks = [
      {
        id: "42",
        todo: "Do something nice for someone I care about",
        completed: false,
      },
    ];
    const response = await request(app)
      .patch("/api/v1/tasks/42")
      .send({ todo: "Updated task", completed: true });
    expectJson(response, 200);
    expect(response.body).toEqual({
      id: "42",
      todo: "Updated task",
      completed: true,
    });

    const saved = await request(app).get("/api/v1/tasks/42");
    expectJson(saved, 200);
    expect(saved.body).toEqual(response.body);
  });

  it("updates only completed and keeps the previous todo", async () => {
    mockTasks = [
      {
        id: "43",
        todo: "Do something nice for someone I care about",
        completed: false,
      },
    ];
    const response = await request(app)
      .patch("/api/v1/tasks/43")
      .send({ completed: true });
    expectJson(response, 200);
    expect(response.body).toEqual({
      id: "43",
      todo: "Do something nice for someone I care about",
      completed: true,
    });
  });

  it("returns 404 when the id does not exist", async () => {
    mockTasks = [];
    const response = await request(app)
      .patch("/api/v1/tasks/non-exist-id")
      .send({ todo: "Updated task", completed: true });
    expectJson(response, 404);
    expect(response.body.message).toBe("Task with id non-exist-id not found");
  });
});

describe("DELETE /api/v1/tasks/{id}", () => {
  it("deletes the task and then GET returns 404", async () => {
    mockTasks = [
      {
        id: "1",
        todo: "Do something nice for someone I care about",
        completed: false,
      },
    ];
    const response = await request(app).delete("/api/v1/tasks/1");
    expectJson(response, 200);
    expect(response.body.message).toBe("Task with id 1 was deleted");

    const missing = await request(app).get("/api/v1/tasks/1");
    expectJson(missing, 404);
    expect(missing.body.message).toBe("Task with id 1 not found");
  });

  it("returns 404 when the id does not exist", async () => {
    mockTasks = [];
    const response = await request(app).delete("/api/v1/tasks/non-exist-id");
    expectJson(response, 404);
    expect(response.body.message).toBe("Task with id non-exist-id not found");
  });
});
