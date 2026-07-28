interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: string | null;

  lastOperand: number | null;   // '=' 반복용: 마지막으로 계산에 쓴 우항 값

  shouldResetDisplay: boolean;  // 다음 숫자 입력이 "새로 시작"인지
  isError: boolean;             // 0 나누기 등 에러 발생 여부
}

const calcState: CalculatorState = {
  display: "0",
  previousValue: null,
  operator: null,
  lastOperand: null,
  shouldResetDisplay: true,
  isError: false
}

const displayTag = document.getElementById('calc-display') as HTMLDivElement;
const btnContainerTag = document.getElementById('button-container') as HTMLDivElement;

btnContainerTag.addEventListener('click', (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (!target.matches('button'))
    return;

  if (target.dataset.num) {
    const numEntered = target.dataset.num;

    if (calcState.shouldResetDisplay){
      calcState.display = numEntered;
      calcState.shouldResetDisplay = false;
    } else {
      calcState.display += numEntered;
    }
  }

  if (target.dataset.action) {
    const action = target.dataset.action;

    if (action === "ac") {
      calcState.display = "0";
      calcState.previousValue = null;
      calcState.operator = null;
      calcState.shouldResetDisplay = true;
    } else if (action === "div" || action === "mul" || action === "minus" || action === "plus") {
      calcState.shouldResetDisplay = true;

      if (calcState.previousValue !== null) {
        calcState.lastOperand = Number(calcState.display);
        calcState.display = formatResult(calculate(calcState.previousValue, Number(calcState.display), calcState.operator));
      }

      calcState.previousValue = Number(calcState.display);

      calcState.operator = action;
    } else if (action === "eql") {
      if (calcState.previousValue === null){
        calcState.display = formatResult(calculate(Number(calcState.display), calcState.lastOperand, calcState.operator));
      } else {
        calcState.lastOperand = Number(calcState.display);
        calcState.display = formatResult(calculate(calcState.previousValue, Number(calcState.display), calcState.operator));
      }

      calcState.previousValue = null;
    } else if (action === "dot") {
      if (!calcState.display.includes('.'))
        calcState.display += ".";
    }
  }

  console.log(calcState)
  render();
});

function calculate(prevVal: number, nextVal: number, operator: string): number {
  switch (operator) {
    case "div":
      if (nextVal === 0) {
        calcState.isError = true;
        return 0;
      }
      return prevVal / nextVal;
    case "mul":
      return prevVal * nextVal;
    case "minus":
      return prevVal - nextVal;
    case "plus":
      return prevVal + nextVal;
    default:
      return 0;
  }
}

function formatResult(value: number): string {
  const cleanedNumber = Number(value.toFixed(10));
  return String(cleanedNumber);
}

function render(): void {
  if (calcState.isError)
    calcState.display = "오류 발생";
  else
    displayTag.textContent = calcState.display;
}
