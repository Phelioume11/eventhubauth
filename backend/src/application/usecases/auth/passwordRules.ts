export const passwordRules = [
  (p: string) => p.length >= 12,
  (p: string) => /[a-z]/.test(p),
  (p: string) => /[A-Z]/.test(p),
  (p: string) => /\d/.test(p),
  (p: string) => /[+=%#/*!?,.]/.test(p),
];

export const isPasswordValid = (password: string) => passwordRules.every((rule) => rule(password));
