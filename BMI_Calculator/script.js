let historyData = JSON.parse(localStorage.getItem('bmiHistory')) || [];
const unitSelect = document.getElementById('unitSelect');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const resultDiv = document.getElementById('result');
const historyDiv = document.getElementById('history');
const chartDiv = document.getElementById('chart');

function changeUnit(){
    const unit = unitSelect.value;
    weightInput.value = "";
    heightInput.value = "";
    weightInput.placeholder = unit === 'metric' ? 'Weight (kg)' : 'Weight (lbs)';
    heightInput.placeholder = unit === 'metric' ? 'Height (cm)' : 'Height (in)';
}

function calculateBMI() {
    let weight = parseFloat(weightInput.value);
    let height = parseFloat(heightInput.value);
    const unit = unitSelect.value;

if(!weight || !height || weight <= 0 || height <= 0){
    alert('Please enter valid positive numbers for weight and height.');
    return;
}

if(unit === 'imperial'){
    weight = weight * 0.453592; // lbs to kg
    height = height * 2.54; // in to cm
}

const heightM = height / 100;
const bmi = weight / (heightM **2);

let category = '', className = '';
if(bmi < 18.5){ category='Underweight'; className='underweight'; }
    else if(bmi < 25){ category='Normal'; className='normal'; }
    else if(bmi < 30){ category='Overweight'; className='overweight'; }
    else { category='Obese'; className='obese'; }

resultDiv.textContent = `BMI: ${bmi.toFixed(2)} - ${category}`;
resultDiv.className = `result ${className}`;

historyData.push({bmi: bmi, category});
if(historyData.length > 5) historyData.shift();
localStorage.setItem('bmiHistory', JSON.stringify(historyData));
updateHistory();
}

function updateHistory(){
    historyDiv.innerHTML = '<strong>History:</strong>';
    chartDiv.innerHTML = '';

const maxBMI = Math.max(...historyData.map(i => i.bmi), 30);

historyData.forEach((item, index)=>{
    const div = document.createElement('div');
    div.className = 'history-item';
    
    const span = document.createElement('span');
    span.textContent = `${item.bmi.toFixed(2)} - ${item.category}`;
    div.appendChild(span);
    
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener("click", ()=> deleteEntry(index));
    div.appendChild(delBtn);
    
    historyDiv.appendChild(div);

    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.width = `${(item.bmi / maxBMI) * 100}%`;
    bar.textContent = item.bmi.toFixed(2);

switch(item.category){
    case 'Underweight': bar.style.backgroundColor = '#ffeb3b'; bar.style.color='black'; break;
    case 'Normal': bar.style.backgroundColor = '#4caf50'; bar.style.color='white'; break;
    case 'Overweight': bar.style.backgroundColor = '#ff9800'; bar.style.color='white'; break;
    case 'Obese': bar.style.backgroundColor = '#f44336'; bar.style.color='white'; break;
}

    chartDiv.appendChild(bar);
});
}

function deleteEntry(index){
    historyData.splice(index, 1);
    localStorage.setItem('bmiHistory', JSON.stringify(historyData));
    updateHistory();
}

function clearHistory(){
    historyData = [];
    localStorage.removeItem('bmiHistory');
updateHistory();
}

// Initialize
updateHistory();
changeUnit();
