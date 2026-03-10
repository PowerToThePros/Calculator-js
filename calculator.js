let displayText = document.querySelector('.js-result-text');
let displayHisory = document.querySelector('.js-result-calculation');

let calucation = '';
calucation = localStorage.getItem('calc') || calucation;

updateDisplayText(calucation);

function updateCalculation(operation)
{
  calucation += operation;
  updateDisplayText(calucation);

  localStorage.setItem('calc', calucation);
}

function updateDisplayText(newText)
{
  displayText.innerHTML = newText;
}

function updateDisplayHistory(newText)
{
  displayHisory.innerHTML = newText;
}

function clearCalculation()
{
  calucation = '';
  displayText.innerHTML = calucation;
  displayHisory.innerHTML = '';
  localStorage.setItem('calc', calucation);
}