(function (root) {
  "use strict";

  const SPECIAL_CHARACTERS = "!@#$%^&*()_+-=[]{}|;:,.<>/?";
  const SPECIAL_PATTERN = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>/?]/;

  // One entry for each rule that the checklist shows.
  const RULES = [
    { key: "length", label: "8+ characters", test: (pw) => pw.length >= 8 },
    { key: "lower", label: "Lowercase letter", test: (pw) => /[a-z]/.test(pw) },
    { key: "upper", label: "Uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
    { key: "number", label: "Number", test: (pw) => /[0-9]/.test(pw) },
    { key: "special", label: "Special character", test: (pw) => SPECIAL_PATTERN.test(pw) }
  ];

  // Same order and same messages as password/password_strength_checker.py.
  function checkPasswordStrength(password) {
    let message;

    if (password.length < 8) {
      message = "Weak : Password is too short (min 8 characters).";
    } else if (!/[a-z]/.test(password)) {
      message = "Weak : Missing lowercase letter.";
    } else if (!/[A-Z]/.test(password)) {
      message = "Weak : Missing uppercase letter.";
    } else if (!/[0-9]/.test(password)) {
      message = "Weak : Missing number.";
    } else if (!SPECIAL_PATTERN.test(password)) {
      message = "Weak : Missing special character.";
    } else {
      message = "Strong : Password meets requirements.";
    }

    return { message: message, strong: message.startsWith("Strong") };
  }

  function getRuleResults(password) {
    return RULES.map((rule) => ({
      key: rule.key,
      label: rule.label,
      ok: password.length > 0 && rule.test(password)
    }));
  }

  const api = {
    SPECIAL_CHARACTERS: SPECIAL_CHARACTERS,
    RULES: RULES,
    checkPasswordStrength: checkPasswordStrength,
    getRuleResults: getRuleResults
  };

  root.PasswordRules = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
