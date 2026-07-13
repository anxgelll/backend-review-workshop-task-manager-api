const express = require("express");
const { db } = require("./models");
const tasksRouter = require("./routes/tasks");
const usersRouter = require("./routes/users");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.redirect("/api/tasks");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}

app.use(logger);

app.use("/api/tasks", tasksRouter);
app.use("/api/users", usersRouter);

db.sync().then(() => {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});
