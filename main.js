// 1.1

const convertTemperature = (celsius, toFahrenheit) => {
    if (toFahrenheit) {
        return (celsius * 9 / 5) + 32;
    } else {
        return (celsius - 32) * 5 / 9;
    }
};

console.log(convertTemperature(0, true));
console.log(convertTemperature(32, false));

// 1.2

const validatePassword = (password) => {
     let hasLetter = /[a-zA-Z]/.test(password);
    let hasNumber = /[0-9]/.test(password);

    if (password.length > 8 && hasLetter && hasNumber) {
        return true;
    } else {
        return false;
    }
};

console.log(validatePassword("qwerty123"));
console.log(validatePassword("123456789"));

// 1.3

const calculate = (a, b, operation) => {
    if (operation === "+") {
        return a + b;
    } else if (operation === "-") {
        return a - b;
    } else if (operation === "*") {
        return a * b;
    } else if (operation === "/") {
        return a / b;
    } else {
        return;
    }
};

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));


// 2

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

const buttons = document.querySelectorAll(".operation-btn");

const calculate1 = (a, b, operation) => {
    if (operation === "+") {
        return a + b;
    } else if (operation === "-") {
        return a - b;
    } else if (operation === "*") {
        return a * b;
    } else if (operation === "/") {
        return a / b;
    } else {
        return;
    }
};

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const a = Number(num1.value);
        const b = Number(num2.value);

        let op = btn.textContent;

        if (op === "×") op = "*";
        if (op === "÷") op = "/";

        const res = calculate(a, b, op);

        result.textContent = "Результат: " + res;
    });
});