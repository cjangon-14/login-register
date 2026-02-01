const loginText = document.querySelector(".title-text .login");
const loginForm = document.querySelector("form.login");
const loginBtn = document.querySelector("label.login");
const signupBtn = document.querySelector("label.signup");
const signupLink = document.querySelector("form .signup-link a");

signupBtn.onclick = () => {
  loginForm.style.marginLeft = "-50%";
  loginText.style.marginLeft = "-50%";
};
loginBtn.onclick = () => {
  loginForm.style.marginLeft = "0%";
  loginText.style.marginLeft = "0%";
};
signupLink.onclick = () => {
  signupBtn.click();
  return false;
};

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

function findUserByEmail(email) {
  return getUsers().find((user) => user.email === email);
}

const signUpForm = document.getElementById("signup-form");
const signUpEmail = document.getElementById("signup-email");
const signUpPassword = document.getElementById("signup-password");
const signUpConfirm = document.getElementById("signup-confirm");

signUpForm.addEventListener("submit", (e) => {
//   e.preventDefault();

  if (signUpPassword.value !== signUpConfirm.value) {
    alert("Passwords do not match");
    return;
  }

  if (findUserByEmail(signUpEmail.value.trim())) {
    alert("Email already registered");
    return;
  }

  const newUser = {
    email: signUpEmail.value.trim(),
    password: signUpPassword.value,
  };

  saveUser(newUser);

  alert("Signup Successful!");
  signUpForm.reset();
});

const logInForm = document.getElementById("login-form");
const logInEmail = document.getElementById("login-email");
const logInPassword = document.getElementById("login-password");

logInForm.addEventListener("submit", (e) => {
//   e.preventDefault();

  const user = findUserByEmail(logInEmail.value.trim());

  if (!user) {
    alert("User not found");
    return;
  }

  if (user.password !== logInPassword.value){
    alert("Incorrect password");
    return;
  }

  alert("Login successful!");
  logInForm.reset();
});
