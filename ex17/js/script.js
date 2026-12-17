const form = document.querySelector("#register-form");
const successMessage = document.querySelector("#form-result");
const fields = {
  fullName: document.querySelector("#full-name"),
  email: document.querySelector("#email"),
  password: document.querySelector("#password"),
  confirmPassword: document.querySelector("#confirm-password")
};
const errors = {
  fullName: document.querySelector("#full-name-error"),
  email: document.querySelector("#email-error"),
  password: document.querySelector("#password-error"),
  confirmPassword: document.querySelector("#confirm-password-error")
};

function validate() {
  const values = Object.fromEntries(
    Object.entries(fields).map(([name, field]) => [name, field.value.trim()])
  );
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  const checks = {
    fullName: values.fullName ? "" : "✗ Vui lòng nhập họ tên.",
    email: emailIsValid ? "" : "✗ Email không hợp lệ (thiếu tên miền).",
    password: values.password.length >= 6 ? "" : "✗ Mật khẩu phải có ít nhất 6 ký tự.",
    confirmPassword:
      values.confirmPassword && values.confirmPassword === values.password
        ? ""
        : "✗ Mật khẩu xác nhận chưa khớp."
  };

  Object.keys(fields).forEach((name) => {
    const field = fields[name];
    const message = checks[name];
    const hasError = Boolean(message);
    field.classList.toggle("invalid", hasError);
    field.classList.toggle("valid", !hasError);
    field.setAttribute("aria-invalid", String(hasError));
    errors[name].textContent = message || "✓ Hợp lệ";
    errors[name].classList.toggle("is-error", hasError);
    errors[name].classList.toggle("is-valid", !hasError);
  });

  return Object.values(checks).every((message) => !message);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";
  if (!validate()) {
    form.querySelector(".invalid")?.focus();
    return;
  }
  successMessage.textContent = "Đăng ký thành công!";
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    if (form.querySelector(".valid, .invalid")) {
      successMessage.textContent = "";
      validate();
    }
  });
});

validate();
