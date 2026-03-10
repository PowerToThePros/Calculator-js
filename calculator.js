let displayText = document.querySelector('.js-result-text');
let displayHisory = document.querySelector('.js-result-calculation');
let clearOnNextInput = false;

let calucation = '';
calucation = localStorage.getItem('calc') || calucation;

updateDisplayText(calucation);

function updateCalculation(operation)
{
  if (clearOnNextInput == true || displayHisory.innerHTML != '')
  {
    clearCalculation();
    clearOnNextInput = false;
  }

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
  clearCalculationDisplayHistory();
  localStorage.setItem('calc', calucation);
}

function solveEquasion()
{
  updateDisplayHistory(calucation + ' =');
  try
  {
    calucation = eval(calucation);
    console.log(`calcuation: ${calucation}`)
    updateDisplayText(calucation);
    calucation = String(calucation);
    localStorage.setItem('calc', ''); // this will clear the saved calculation
  }
  catch (e)
  {
    updateDisplayText('Error');
    clearOnNextInput = true;
  }
}

function clearCalculationDisplayHistory()
{
  displayHisory.innerHTML = '';
}

function deleteFromCalculation(amount)
{
  clearCalculationDisplayHistory();
  calucation = calucation.substring(0,calucation.length - amount);
  updateDisplayText(calucation);
  localStorage.setItem('calc', calucation);
}

