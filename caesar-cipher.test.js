const caesarCipher = require("./caesar-cipher.js");

test("shifts letters correctly", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
})

test("wraps from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
})

test("preserves case", () => {
    expect(caesarCipher("Hello", 3)).toBe("Khoor");
})

test("keeps punctuation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
})