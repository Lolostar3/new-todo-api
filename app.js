require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors('*'));

let todos = [
   { id: 1, task: "Sample Todo", completed: false, dueDate: null },
 {id: 2, task: "Sample Todo 2", completed: false, dueDate: null },
];


app.post("/todos", (req, res) => {
  const NewTodo = {
    id: todos.length + 1,
    task: req.body.task,
    completed: false,
    dueDate: req.body.dueDate || null
  };
  if (!NewTodo.task) return res.status(400).send("Task is required");
  todos.push(NewTodo);
  res.status(201).json(NewTodo);
});

app.get("/todos", (req, res) => {
  res.status(200).json(todos);
});

app.get("/", (req, res) => {
  res.send("API is working");
});

app.get("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).send("Todo not found");
  res.status(200).json(todo);
});

app.patch("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).send("Todo not found");
  todo.task = req.body.task || todo.task;
  todo.completed = req.body.completed !== undefined ? req.body.completed : todo.completed;
  todo.dueDate = req.body.dueDate || todo.dueDate;
  res.status(200).json(todo);
});

app.delete("/todos/:id", (req, res) => {
  const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (todoIndex === -1) return res.status(404).send("Todo not found");
  todos.splice(todoIndex, 1);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API alive on ${PORT}`));