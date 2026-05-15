import { useEffect, useState } from "react";
import "./App.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    type: "",
  });

  const fetchExpenses = async () => {
    const response = await fetch("http://localhost:5000/expenses");

    const data = await response.json();

    setExpenses(data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExpenses();
  }, []);

  async function addExpense() {
    await fetch("http://localhost:5000/addExpense", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    });

    setExpense({
      title: "",
      amount: "",
      type: "",
    });

    fetchExpenses();
  }

  async function deleteExpense(id) {
    await fetch(`http://localhost:5000/deleteExpense/${id}`, {
      method: "DELETE",
    });

    fetchExpenses();
  }

  const totalIncome = expenses
    .filter((item) => item.type === "Income")
    .reduce((acc, item) => acc + Number(item.amount), 0);

  const totalExpense = expenses
    .filter((item) => item.type === "Expense")
    .reduce((acc, item) => acc + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  const data = [
    { name: "Income", value: totalIncome },
    { name: "Expense", value: totalExpense },
  ];

  const COLORS = ["#00C49F", "#FF4444"];

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <div className="balanceBox">
        <h2>Balance: ₹ {balance}</h2>

        <p>Income: ₹ {totalIncome}</p>

        <p>Expense: ₹ {totalExpense}</p>
      </div>

      <div className="chartBox">
        <PieChart width={350} height={300}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Title"
          value={expense.title}
          onChange={(e) =>
            setExpense({
              ...expense,
              title: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Enter Amount"
          value={expense.amount}
          onChange={(e) =>
            setExpense({
              ...expense,
              amount: e.target.value,
            })
          }
        />

        <select
          value={expense.type}
          onChange={(e) =>
            setExpense({
              ...expense,
              type: e.target.value,
            })
          }
        >
          <option value="">Select Type</option>

          <option value="Income">Income</option>

          <option value="Expense">Expense</option>
        </select>

        <button onClick={addExpense}>
          Add Transaction
        </button>
      </div>

      <div className="expenseList">
        {expenses.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.title}</h3>

            <p>₹ {item.amount}</p>

            <p>{item.type}</p>

            <button
              onClick={() =>
                deleteExpense(item._id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;