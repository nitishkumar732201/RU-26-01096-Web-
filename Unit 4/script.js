const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const resultElement = document.getElementById("result");
const resultBox = document.getElementById("resultBox");
const operationButtons = document.querySelectorAll(".operation");
const clearButton = document.getElementById("clearButton");

function getNumbers() {
    const firstNumber = parseFloat(firstNumberInput.value);
    const secondNumber = parseFloat(secondNumberInput.value);

    if (firstNumberInput.value.trim() === "" || secondNumberInput.value.trim() === "") {
        return null;
    }

    if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
        return null;
    }

    return { firstNumber, secondNumber };
}

function formatResult(result) {
    if (Number.isInteger(result)) {
        return result.toString();
    }

    return Number(result.toFixed(6)).toString();
}

function add(firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
    return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
    return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
    if (secondNumber === 0) {
        return null;
    }

    return firstNumber / secondNumber;
}

function showError(message) {
    resultBox.classList.add("error");
    resultElement.textContent = message;
}

operationButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const numbers = getNumbers();
        resultBox.classList.remove("error");

        if (!numbers) {
            showError("Enter both numbers");
            return;
        }

        const operation = button.dataset.operation;
        let result;

        if (operation === "add") {
            result = add(numbers.firstNumber, numbers.secondNumber);
        } else if (operation === "subtract") {
            result = subtract(numbers.firstNumber, numbers.secondNumber);
        } else if (operation === "multiply") {
            result = multiply(numbers.firstNumber, numbers.secondNumber);
        } else if (operation === "divide") {
            result = divide(numbers.firstNumber, numbers.secondNumber);

            if (result === null) {
                showError("Cannot divide by zero");
                return;
            }
        }

        resultElement.textContent = formatResult(result);
    });
});

clearButton.addEventListener("click", function () {
    firstNumberInput.value = "";
    secondNumberInput.value = "";
    resultElement.textContent = "--";
    resultBox.classList.remove("error");
    firstNumberInput.focus();
});
