// simple core logic separated so we can "test" manually
let input = '';
const history = [];

function updateDisplay() {
  const d = document.getElementById('display');
  d.innerText = input === '' ? '0' : input;
}

function append(char) {
  input += char;
  updateDisplay();
}

function clearAll() {
  input = '';
  updateDisplay();
}

function evalExpression(expr) {
  // safe small evaluator: allow digits, operators, dot and spaces
  if (!/^[0-9+\-*/.\s()]+$/.test(expr)) throw new Error('Invalid expression');
  // eslint-disable-next-line no-eval
  const res = eval(expr);
  if (typeof res === 'number' && !Number.isFinite(res)) throw new Error('Math error');
  return res;
}

function calculate() {
  try {
    const result = evalExpression(input);
    history.unshift({ expr: input, result });
    input = String(result);
    updateDisplay();
    renderHistory();
  } catch (e) {
    input = 'Error';
    updateDisplay();
  }
}

function renderHistory() {
  const el = document.getElementById('history');
  el.innerHTML = history.map(h => `<div>${h.expr} = <strong>${h.result}</strong></div>`).join('');
}
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.id === 'clearHistory') { history.length = 0; renderHistory(); }
  // ... السطر القديم يبقى
});

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.key) append(t.dataset.key);
  if (t.dataset && t.dataset.op) append(t.dataset.op);
  if (t.id === 'equals') calculate();
  if (t.id === 'clear') clearAll();
  if (t.id === 'toggleHistory') document.getElementById('history').classList.toggle('hidden');
});

updateDisplay();
