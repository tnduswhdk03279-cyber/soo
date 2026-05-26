// Form validation script
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordConfirmInput = document.getElementById('passwordConfirm');
const phoneInput = document.getElementById('phone');
const termsInput = document.getElementById('terms');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const passwordConfirmError = document.getElementById('passwordConfirmError');
const phoneError = document.getElementById('phoneError');
const termsError = document.getElementById('termsError');

// Validation functions
function validateName(name) {
  if (name.trim().length < 2) {
    return '이름은 최소 2자 이상이어야 합니다.';
  }
  if (name.trim().length > 50) {
    return '이름은 50자 이하여야 합니다.';
  }
  return '';
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return '유효한 이메일 주소를 입력하세요.';
  }
  return '';
}

function validatePassword(password) {
  if (password.length < 8) {
    return '비밀번호는 최소 8자 이상이어야 합니다.';
  }
  if (password.length > 50) {
    return '비밀번호는 50자 이하여야 합니다.';
  }
  return '';
}

function validatePasswordConfirm(password, passwordConfirm) {
  if (password !== passwordConfirm) {
    return '비밀번호가 일치하지 않습니다.';
  }
  return '';
}

function validatePhone(phone) {
  const phoneRegex = /^01[0-9]-\d{3,4}-\d{4}$/;
  if (!phoneRegex.test(phone)) {
    return '유효한 전화번호를 입력하세요. (예: 010-0000-0000)';
  }
  return '';
}

function validateTerms(checked) {
  if (!checked) {
    return '이용약관에 동의해야 합니다.';
  }
  return '';
}

// Real-time validation
nameInput.addEventListener('blur', () => {
  const error = validateName(nameInput.value);
  nameError.textContent = error;
});

emailInput.addEventListener('blur', () => {
  const error = validateEmail(emailInput.value);
  emailError.textContent = error;
});

passwordInput.addEventListener('blur', () => {
  const error = validatePassword(passwordInput.value);
  passwordError.textContent = error;
  // Also check confirm password when password changes
  if (passwordConfirmInput.value) {
    const confirmError = validatePasswordConfirm(
      passwordInput.value,
      passwordConfirmInput.value
    );
    passwordConfirmError.textContent = confirmError;
  }
});

passwordConfirmInput.addEventListener('blur', () => {
  const error = validatePasswordConfirm(
    passwordInput.value,
    passwordConfirmInput.value
  );
  passwordConfirmError.textContent = error;
});

phoneInput.addEventListener('blur', () => {
  const error = validatePhone(phoneInput.value);
  phoneError.textContent = error;
});

termsInput.addEventListener('change', () => {
  const error = validateTerms(termsInput.checked);
  termsError.textContent = error;
});

// Form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate all fields
  const nameErr = validateName(nameInput.value);
  const emailErr = validateEmail(emailInput.value);
  const passwordErr = validatePassword(passwordInput.value);
  const passwordConfirmErr = validatePasswordConfirm(
    passwordInput.value,
    passwordConfirmInput.value
  );
  const phoneErr = validatePhone(phoneInput.value);
  const termsErr = validateTerms(termsInput.checked);

  // Display errors
  nameError.textContent = nameErr;
  emailError.textContent = emailErr;
  passwordError.textContent = passwordErr;
  passwordConfirmError.textContent = passwordConfirmErr;
  phoneError.textContent = phoneErr;
  termsError.textContent = termsErr;

  // If all validations pass
  if (!nameErr && !emailErr && !passwordErr && !passwordConfirmErr && !phoneErr && !termsErr) {
    // Here you would typically send the data to a server
    alert('회원가입이 완료되었습니다!');
    console.log('Form data:', {
      name: nameInput.value,
      email: emailInput.value,
      password: passwordInput.value,
      phone: phoneInput.value,
      terms: termsInput.checked
    });
    // Optionally reset the form
    // form.reset();
  }
});

// Phone number auto-formatting
phoneInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length <= 3) {
    e.target.value = value;
  } else if (value.length <= 7) {
    e.target.value = value.slice(0, 3) + '-' + value.slice(3);
  } else {
    e.target.value = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7, 11);
  }
});
