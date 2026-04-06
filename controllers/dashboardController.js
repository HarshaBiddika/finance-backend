const Record = require("../models/Record");

exports.getSummary = async (req, res) => {
  const records = await Record.find();

  let income = 0;
  let expense = 0;

  records.forEach(r => {
    if (r.type === "income") {
      income += r.amount;
    } else if (r.type === "expense") {
      expense += r.amount;
    }
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense
  });
};