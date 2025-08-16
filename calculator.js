// Get DOM elements
const num1Input = document.getElementById("number1");
const num2Input = document.getElementById("number2");
const resultDisplay = document.getElementById("calculation-result");

// Function to perform calculation
function calculate(operation) {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    // Handle empty input
    if (isNaN(num1) || isNaN(num2)) {
        resultDisplay.textContent = "Please enter both numbers";
        return;
    }

    let result;

    switch (operation) {
        case "add":
            result = num1 + num2;
            break;
        case "subtract":
            result = num1 - num2;
            break;
        case "multiply":
            result = num1 * num2;
            break;
        case "divide":
            if (num2 === 0) {
                resultDisplay.textContent = "Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;
        default:
            result = "Invalid operation";
    }

    resultDisplay.textContent = result;
}

// Add event listeners to buttons
document.getElementById("add").addEventListener("click", () => calculate("add"));
document.getElementById("subtract").addEventListener("click", () => calculate("subtract"));
document.getElementById("multiply").addEventListener("click", () => calculate("multiply"));
document.getElementById("divide").addEventListener("click", () => calculate("divide"));