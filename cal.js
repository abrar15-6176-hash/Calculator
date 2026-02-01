function appendValue(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function deleteLast() {
    var current = document.getElementById('display').value;
    document.getElementById('display').value = current.slice(0, -1);
}

function calculate() {
    var display = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function appendValue(value) {
    document.getElementById('display').value += value;
}

function convertCtoF() {
    let display = document.getElementById('display');
    let celsius = parseFloat(display.value);
    if (!isNaN(celsius)) {
        let fahrenheit = (celsius * 9/5) + 32;
        display.value = fahrenheit.toFixed(2); 
    } else {
        display.value = "Error";
    }
}

function convertFtoC() {
    let display = document.getElementById('display');
    let fahrenheit = parseFloat(display.value);
    if (!isNaN(fahrenheit)) {
        let celsius = (fahrenheit - 32) * 5/9;
        display.value = celsius.toFixed(2);
    } else {
        display.value = "Error";
    }
}