const num = document.querySelectorAll("#num-btn");

const opBtn = document.querySelectorAll("button.operators");

const display = document.getElementById("display");

const result = document.querySelector(".equal");

const clear = document.querySelector(".clear");

let a = "";
let b = "";
let oper = null;

num.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (oper === null) {
      a += btn.value;
      display.textContent = `${a}`;
    } else {
      b += btn.value;
      display.textContent = `${b}`;
    }
  });
});

opBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (oper === null) {
      oper = btn.value;
      display.textContent = `${oper}`;
    }
  });
});

result.addEventListener("click", () => {
  operate(a, b, oper);
});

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
  return Math.round(a * b * 1000) / 1000;
}
function div(a, b) {
  return Math.round((a / b) * 1000) / 1000;
}

function operate(a, b, oper) {
  a = Number(a);
  b = Number(b);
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

function clearDisplay() {
  display.textContent = 0;
  a = "";
  b = "";
  oper = null;
}
