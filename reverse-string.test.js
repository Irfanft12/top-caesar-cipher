const reverseString = require("./reverse-string.js");

test("reverses the string", () => {
    expect(reverseString("hello")).toBe("olleh");
});