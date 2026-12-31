const entry = document.getElementById("password");
const toggleBtn = document.getElementById("toggle");
const result = document.getElementById("result");
const barFill = document.getElementById("barFill");
const ruleItems = document.querySelectorAll("#rules li");

const SPECIAL = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>/?]/;

function getChecks(pw) {
  return {
    length: pw.length >= 8,
    lower: /[a-z]/.test(pw),
    upper: /[A-Z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: SPECIAL.test(pw)
  };
}

function checkPasswordStrength() {
  const password = entry.value;
  let message;

  if (password.length < 8) {
    message = "Weak : Password is too short (min 8 characters).";
  } else if (!/[a-z]/.test(password)) {
    message = "Weak : Missing lowercase letter.";
  } else if (!/[A-Z]/.test(password)) {
    message = "Weak : Missing uppercase letter.";
  } else if (!/[0-9]/.test(password)) {
    message = "Weak : Missing number.";
  } else if (!SPECIAL.test(password)) {
    message = "Weak : Missing special character.";
  } else {
    message = "Strong : Password meets requirements.";
  }

  result.textContent = message;
  result.className = message.startsWith("Strong") ? "strong" : "weak";
}

function updateChecklist() {
  const checks = getChecks(entry.value);
  let passed = 0;

  ruleItems.forEach((item) => {
    const ok = entry.value.length > 0 && checks[item.dataset.check];
    item.classList.toggle("ok", ok);
    if (ok) passed++;
  });

  barFill.style.width = (passed / ruleItems.length) * 100 + "%";
  barFill.classList.toggle("strong", passed === ruleItems.length);
}

function togglePassword() {
  const hidden = entry.type === "password";
  entry.type = hidden ? "text" : "password";
  toggleBtn.textContent = hidden ? "HIDE" : "SHOW";
  toggleBtn.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
}

document.getElementById("check").addEventListener("click", checkPasswordStrength);
toggleBtn.addEventListener("click", togglePassword);
entry.addEventListener("input", updateChecklist);
entry.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkPasswordStrength();
});
