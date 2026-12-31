export function isValidCodeFormat(code: string) {
  return RegExp(/^[A-Za-z0-9]{7}$/).test(code);
}
