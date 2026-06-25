const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll(".num-btn");
const operatorButtons = document.querySelectorAll(".op-btn");
const equalBtn = document.querySelector(".equal-btn");
const clearBtn = document.querySelector(".clear-btn");
const deleteBtn = document.querySelector(".delete-btn");
const decimalBtn = document.querySelector("#deci");

let firstNumber = "";
let secondNumber = "";
let operator = null;

numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    display.value += btn.textContent;
  });
});

operatorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    firstNumber = display.value;

    operator = btn.textContent;

    display.value = "";
  });
});

equalBtn.addEventListener("click", () => {
  secondNumber = display.value;
  let result = null;

  switch (operator) {
    case "+":
      result = parseFloat(firstNumber) + parseFloat(secondNumber);
      break;
    case "-":
      result = parseFloat(firstNumber) - parseFloat(secondNumber);
      break;
    case "*":
      result = parseFloat(firstNumber) * parseFloat(secondNumber);
      break;
    case "/":
      result = parseFloat(firstNumber) / parseFloat(secondNumber);
      break;
    case "%":
      result = parseFloat(firstNumber) % parseFloat(secondNumber);
      break;

      default: result = display.value;
  }

  display.value = result;
  firstNumber = result;
  secondNumber= "";
  operator= null;
});

clearBtn.addEventListener("click", ()=>{
    firstNumber = "";
    secondNumber = "";
    operator = null;
    display.value = "";
})


deleteBtn.addEventListener("click", ()=>{
    display.value =display.value.slice(0, -1);
})

decimalBtn.addEventListener("click", ()=>{
    if(!display.value.includes(".")){
        display.value += ".";
    }
})