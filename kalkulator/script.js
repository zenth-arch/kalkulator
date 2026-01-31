function tombolAngka(value) {
    document.getElementById('display').value += value;
}

function tombolReset() {
    document.getElementById('display').value = '';
}

function hasilAngka() {
    conts = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "ERROR";
    }
}