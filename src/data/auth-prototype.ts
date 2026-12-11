export const passwordPolicy = {
  minLength: 8,
  requiresLetter: true,
  requiresNumber: true,
};

export const passwordPolicyText =
  "Use at least 8 characters with at least one letter and one number.";

export const validatePassword = (password: string) => {
  const errors: string[] = [];
  if (password.length < passwordPolicy.minLength) {
    errors.push(`At least ${passwordPolicy.minLength} characters`);
  }
  if (passwordPolicy.requiresLetter && !/[A-Za-z]/.test(password)) {
    errors.push("At least one letter");
  }
  if (passwordPolicy.requiresNumber && !/\d/.test(password)) {
    errors.push("At least one number");
  }
  return errors;
};
