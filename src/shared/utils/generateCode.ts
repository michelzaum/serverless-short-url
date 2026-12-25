import { randomInt } from "crypto";

const lowerCaseAlphabet = Array.from({ length: 26}, (v, n) => String.fromCharCode(n + 97));
const upperCaseAlphabet = Array.from({ length: 26 }, (v, n) => String.fromCharCode(n + 65));
const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export function generateCode(): string {
  const allowedCharacters = [...lowerCaseAlphabet, ...upperCaseAlphabet, ...numbers];

  let generatedCode = '';
  for (let i = 0; i < 7; i++) {
    generatedCode += allowedCharacters[randomInt(allowedCharacters.length)];
  }

  return generatedCode;
}
