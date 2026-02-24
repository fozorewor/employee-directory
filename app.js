import express from "express";

const app = express();

app.use(express.json());

// Placeholder employee data
const employees = [
   { id: 1, name: "Carolynn McGinlay" },
  { id: 2, name: "Lodovico Filon" },
  { id: 3, name: "Jefferey Wahlberg" },
  { id: 4, name: "Kayley Tures" },
  { id: 5, name: "Rickard Carver" },
  { id: 6, name: "Michael Stryde" },
  { id: 7, name: "Averell Santino" },
  { id: 8, name: "Constantina Connue" },
  { id: 9, name: "Verile Bondesen" },
  { id: 10, name: "Gwen Grollmann" },
];

// GET
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// GET /employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

/**
This route (employees/random) must be defined before /employees/:id to ensure it is matched correctly by Express.
 */
app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const randomEmployee = employees[randomIndex];
  res.json(randomEmployee);
});

// GET /employees/:id

app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find(employee => employee.id === id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.json(employee);
});

export default app;