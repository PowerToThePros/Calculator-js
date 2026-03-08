let displayText = document.querySelector('.js-displayText');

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