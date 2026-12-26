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
    } else if (oper != null) {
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
  return Math.round((a + b) * 1000) / 1000;
}
function sub(a, b) {
  return Math.round((a - b) * 1000) / 1000;
}
function mul(a, b) {
  return Math.round((a * b) * 1000) / 1000;
}
function div(a, b) {
  return Math.round((a / b) * 1000) / 1000;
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
      oper = "Zero day attacks are prohibited ";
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
  display.textContent = '';
  a = null;
  b = null;
  oper = null;
  updateAVar(digitA);
  updateBVar(digitB);
  updateOp();
}
