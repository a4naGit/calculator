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

opBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (oper === null) {
      oper = btn.value;
      updateOp(oper);
    }
  });
});

result.addEventListener("click", () => {
  operate();
  console.log('pressed');
});

function add(a, b, oper) {
  oper = a + b;
  return oper;
}
function sub(a, b, oper) {
  oper = b - a;
  return oper;
}
function mul(a, b, oper) {
  oper = a * b;
  return oper;
}
function div(a, b, oper) {
  oper = a / b;
  return oper;
}


function operate(a, b, oper, display) {
  if(oper === '+') oper = add(a, b);
  if(oper === '-') oper = sub(a, b);
  if(oper === '*') oper = mul(a, b);
  if(oper === '/') oper = div(a, b);

  display.textContent = `${oper}`;


}

function updateAVar(digitA) {
  digitA.textContent = `${a}`;
}

function updateBVar(digitB) {
  digitB.textContent = `${b}`;
}

function updateOp(oper) {
  sign.textContent = `${oper}`;
}
