const express = require("express");
const mongoose = require("mongoose");
const Expense = require("./models/Expense");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/expenseDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

app.post("/addExpense", async (req, res) => {
  const expense = new Expense(req.body);

  await expense.save();

  res.send("Expense Added Successfully");
});

app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find();

  res.json(expenses);
});

app.delete("/deleteExpense/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);

  res.send("Expense Deleted");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});