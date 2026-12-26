const num = document.querySelectorAll("#num-btn");
const opBtn = document.querySelectorAll(".op-btn");
const digitA = document.getElementById("digitA");
const digitB = document.getElementById("digitB");
const sign = document.getElementById("sign");
const display = document.getElementById("display");
const result = document.querySelector(".equal");
const clear = document.querySelector(".clear");

let a = null;
let b = null;
let oper = null;

// keypad buttons
num.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (a === null) {
      a = Number(btn.value);
      updateAVar(digitA);
    } else {
      b = Number(btn.value);
      updateBVar(digitB);
    }
  });
});

// operator buttons
opBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (oper === null && a != null) {
      oper = btn.value;
      updateOp();
    }
  });
});

// equal to button
result.addEventListener("click", () => {
  operate(a, b, oper);
});

// clear button
clear.addEventListener("click", () => {
  clearDisplay();
});

function add(a, b) {
  return a + b;
}
function sub(a, b) {
  return a - b;
}
function mul(a, b) {
  return a * b;
}
function div(a, b) {
  return a / b;
}

function operate(a, b, oper) {
  if (oper === "+") {
    oper = add(a, b);
  } else if (oper === "-") {
    oper = sub(a, b);
  } else if (oper === "*") {
    oper = mul(a, b);
  } else if (oper === "/") {
    if (b === 0) {
      oper = "Division by 0 not allowed You Donkey.";
    } else {
      oper = div(a, b);
    }
  }
  display.textContent = `${oper}`;
}

function updateAVar(digitA) {
  digitA.textContent = `${a}`;
}

function updateBVar(digitB) {
  digitB.textContent = `${b}`;
}

function updateOp() {
  sign.textContent = `${oper}`;
}

function clearDisplay() {
  display.textContent = "";
}
