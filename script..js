//key pad
const num = document.querySelectorAll("#num-btn");

//operators
const opBtn = document.querySelectorAll(".op-btn");

// display div
const display = document.getElementById("display");

// equal to for returning result of a oper b
const result = document.querySelector(".equal");

// clear the contents of display div
const clear = document.querySelector(".clear");


// use to update display

let a = null; 
let b = null; 
let oper = null;

// keypad buttons
num.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (a === null) {
      a = Number(btn.value);
      updateAVar(a);
    } else if (oper != null) {
      b = Number(btn.value);
      updateBVar(b);
    }
  });
});

// operator buttons
opBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (oper === null  && b === null && a != null) {
      oper = btn.value;
      updateOp(oper);
    }
  });
});

// equal to button
result.addEventListener("click", () => {
  operate(a, b, oper);
});

// clear button
clear.addEventListener("click", () => {
  clearDisplay(a, b, oper);
  
});

// math operations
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

//operate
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

function updateAVar(a) {
  display.textContent = `${a}`;
}

function updateBVar(b) {
  display.textContent = `${b}`;
}

function updateOp(oper) {
  display.textContent = `${oper}`;
}

function clearDisplay() {
  display.textContent = '';
  a = null;
  b = null;
  oper = null;
}
