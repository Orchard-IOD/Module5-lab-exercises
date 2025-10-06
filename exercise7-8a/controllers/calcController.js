const Calculator = require("../libraries/Calc");
let myCalc = new Calculator();

const add = (req, res) => {
  let num1 = parseInt(req.query.num1);
  let num2 = parseInt(req.query.num2);

  let result = myCalc.calculate("add", num1, num2);

  res.status(200).json({ result });
};

const sub = (req, res) => {
  let num1 = parseInt(req.query.num1);
  let num2 = parseInt(req.query.num2);

  let result = myCalc.calculate("sub", num1, num2);

  res.status(200).json({ result });
};

const div = (req, res) => {
  let num1 = parseInt(req.query.num1);
  let num2 = parseInt(req.query.num2);

  let result = myCalc.calculate("div", num1, num2);

  res.status(200).json({ result });
};

const mult = (req, res) => {
  let num1 = parseInt(req.query.num1);
  let num2 = parseInt(req.query.num2);

  let result = myCalc.calculate("mult", num1, num2);

  res.status(200).json({ result });
};

module.exports = {
  add,
  sub,
  div,
  mult,
};
