const typingScreen = document.querySelector("#typing");
const resultScreen = document.querySelector("#result");
const buttons = document.querySelectorAll(".buttons button");
let openbracket = true;

buttons.forEach(button => {
    button.addEventListener("click", () => handleInput(button.innerText));
});

// NEW: handle key presses
document.addEventListener("keydown", (e) => {
    const key = e.key;

    // Allow digits and decimal
    if (!isNaN(key) || key === ".") {
        handleInput(key);
    }

    // Allow operators
    else if (["+", "-", "*", "/", "%"].includes(key)) {
        handleInput(key);
    }

    // Brackets
    else if (key === "(" || key === ")") {
        handleInput("()");
    }

    // Enter key → calculate
    else if (key === "Enter") {
        handleInput("=");
    }

    // Backspace key → delete last character
    else if (key === "Backspace") {
        handleInput("X");
    }

    // Escape key → all clear
    else if (key === "Escape") {
        handleInput("AC");
    }
});

// Reusable input handler for both click and keyboard
function handleInput(value) {
    switch(value) {
        case "AC":
            typingScreen.innerText = "";
            resultScreen.innerText = "";
            break;

        case "=":
            try {
                const expression = typingScreen.innerText;
                const result = eval(expression);
                resultScreen.innerText = result;
            } catch {
                resultScreen.innerText = "error";
            }
            break;

        case "()":
            if (openbracket) {
                typingScreen.innerText += " ( ";
            } else {
                typingScreen.innerText += " ) ";
            }
            openbracket = !openbracket;
            break;

        case "+":
        case "-":
        case "*":
        case "/":
        case "%":
            typingScreen.innerText = typingScreen.innerText.trimEnd() + ` ${value} `;
            break;

        case "X": // Clear last character
            typingScreen.innerText = typingScreen.innerText.trimEnd().slice(0, -1);
            break;

        default:
            typingScreen.innerText += value;
    }

    // Auto-scroll to right after typing
    typingScreen.scrollLeft = typingScreen.scrollWidth;
}
