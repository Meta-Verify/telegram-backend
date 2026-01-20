const express = require("express");
const { getUser } = require("./db");

const app = express();
app.use(express.json());

app.post("/task", (req, res) => {
  const { user_id, task_id } = req.body;
  const user = getUser(user_id);

  if (user.tasks.includes(task_id)) {
    return res.json({
      message: "❌ Task already completed",
      balance: user.balance
    });
  }

  user.tasks.push(task_id);
  user.balance += 10;

  res.json({
    message: "✅ Task completed! +10 coin",
    balance: user.balance
  });
});

app.post("/withdraw", (req, res) => {
  const { user_id } = req.body;
  const user = getUser(user_id);

  if (user.balance < 100) {
    return res.json({
      message: "❌ Minimum 100 coin লাগবে"
    });
  }

  user.balance -= 100;

  res.json({
    message: "✅ Withdraw request received"
  });
});

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});