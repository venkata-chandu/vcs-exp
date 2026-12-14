
const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function scientific(operation) {
    const number = Number(display.value);

    if (display.value === "" || !Number.isFinite(number)) {
        display.value = "Error";
        return;
    }

    let result;

    switch (operation) {
        case "sin":
            result = Math.sin(number * Math.PI / 180);
            break;
        case "cos":
            result = Math.cos(number * Math.PI / 180);
            break;
        case "tan":
            result = Math.tan(number * Math.PI / 180);
            break;
        case "sqrt":
            result = Math.sqrt(number);
            break;
        case "square":
            result = number * number;
            break;
    }

    display.value = Number.isFinite(result)
        ? Number(result.toFixed(8))
        : "Error";
}

function calculate() {
    try {
        const expression = display.value;

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = Number(result.toFixed(8));
    } catch (error) {
        display.value = "Error";
    }
}
