const display = document.getElementById('display');

// Append numbers and operators to the calculator screen
function appendValue(value) {
    display.value += value;
}

// Clear the entire screen
function clearDisplay() {
    display.value = '';
}

// Delete the last typed character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Evaluate mathematical expressions safely
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

// Toggle light effect on button click
function toggleLight() {
    const lightBox = document.getElementById('lightBox');
    const lightButton = document.getElementById('lightButton');

    if (lightBox.classList.contains('light-off')) {
        lightBox.classList.remove('light-off');
        lightBox.classList.add('light-on');
        lightButton.textContent = 'Turn off Light';
    } else {
        lightBox.classList.remove('light-on');
        lightBox.classList.add('light-off');
        lightButton.textContent = 'Turn on Light';
    }
}
