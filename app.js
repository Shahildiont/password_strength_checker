const entry = document.getElementById("password");
const toggleBtn = document.getElementById("toggle");
const result = document.getElementById("result");
const barFill = document.getElementById("barFill");
const ruleList = document.getElementById("rules");
const clearBtn = document.getElementById("clear");
const capsHint = document.getElementById("capsHint");
const rules = window.PasswordRules;

function checkPasswordStrength() {
  const outcome = rules.checkPasswordStrength(entry.value);
  result.textContent = outcome.message;
  result.className = outcome.strong ? "strong" : "weak";
}

function updateChecklist() {
  const results = rules.getRuleResults(entry.value);
  let passed = 0;

  results.forEach((item) => {
    const row = ruleList.querySelector('[data-check="' + item.key + '"]');
    if (row) row.classList.toggle("ok", item.ok);
    if (item.ok) passed++;
  });

  barFill.style.width = (passed / results.length) * 100 + "%";
  barFill.classList.toggle("strong", passed === results.length);
}

function togglePassword() {
  const hidden = entry.type === "password";
  entry.type = hidden ? "text" : "password";
  toggleBtn.textContent = hidden ? "HIDE" : "SHOW";
  toggleBtn.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
}

function clearForm() {
  entry.value = "";
  result.textContent = "Result:";
  result.className = "";
  updateChecklist();
  entry.focus();
}

function updateCapsHint(event) {
  const on = typeof event.getModifierState === "function" && event.getModifierState("CapsLock");
  capsHint.hidden = !on;
}

document.getElementById("check").addEventListener("click", checkPasswordStrength);
entry.addEventListener("keydown", updateCapsHint);
entry.addEventListener("keyup", updateCapsHint);
clearBtn.addEventListener("click", clearForm);
toggleBtn.addEventListener("click", togglePassword);
entry.addEventListener("input", updateChecklist);
entry.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkPasswordStrength();
});
