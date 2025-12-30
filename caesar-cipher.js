function caesarCipher(str, shift) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const shiftNormalized = shift % 26;

    return str
            .split("")
            .map(char => {
                const lowerChar = char.toLowerCase();
                const idx = alphabet.indexOf(lowerChar);

                if (idx === -1) return char;

                const shiftedIndex = (idx + shiftNormalized + 26) % 26;
                const shiftedChar = alphabet[shiftedIndex];

                return char === lowerChar
                    ? shiftedChar
                    : shiftedChar.toUpperCase();
            })
            .join("");
}

module.exports = caesarCipher;