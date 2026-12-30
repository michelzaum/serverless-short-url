export function isValidCodeFormat(code: string) {
  if (code.length != 7) {
    return false;
  }

  return RegExp(/^[a-zA-Z0-9_]*/).test(code);
}
