const calculator = require("./calculator.js");

test("add function", () => {
    expect(calculator.add(1, 2)).toBe(3);
});

test("subtract function", () => {
    expect(calculator.subtract(4, 2)).toBe(2);
});

test("multiply function", () => {
    expect(calculator.multiply(2, 3)).toBe(6);
});

test("divide function", () => {
    expect(calculator.divide(4, 2)).toBe(2);
});

