export type PasswordRule = {
  id: string;
  label: string;
  isValid: (password: string) => boolean;
};

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "12 caractères minimum", isValid: (p) => p.length >= 12 },
  { id: "lowercase", label: "minuscules", isValid: (p) => /[a-z]/.test(p) },
  { id: "uppercase", label: "majuscules", isValid: (p) => /[A-Z]/.test(p) },
  { id: "digit", label: "chiffres", isValid: (p) => /\d/.test(p) },
  { id: "special", label: "caractères spéciaux (+=%#/*!?,.)", isValid: (p) => /[+=%#/*!?,.]/.test(p) },
];

export const checkPassword = (password: string) =>
  PASSWORD_RULES.map((rule) => ({ id: rule.id, label: rule.label, valid: rule.isValid(password) }));

export const isPasswordValid = (password: string) => PASSWORD_RULES.every((rule) => rule.isValid(password));
