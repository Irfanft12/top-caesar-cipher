const capitalize = require("./capitalize.js");

test("capitalizes the first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
})