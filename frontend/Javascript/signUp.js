const password = document.getElementById("password"),
      pwMsg = document.getElementById("pwMsg"),
      confirmPassword = document.getElementById("confirmPassword"),
      CfMsg = document.getElementById("CfMsg"),
      backBtn = document.getElementById("backBtn");

const sb = window.sb;

backBtn.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "../../index.html";
  }, 500);
});

password.addEventListener("input", () => {
  pwMsg.style.display = "block";

  if (password.value.length >= 8) {
    pwMsg.textContent = "Password length is valid";
    pwMsg.className = "match";
  } else {
    pwMsg.textContent = `Password needs ${8 - password.value.length} more!`;
    pwMsg.className = "notMatch";
  }

  if (password.value.length >= 10) {
    pwMsg.textContent = "Password is too long";
    pwMsg.className = "notMatch";
  }
});

confirmPassword.addEventListener("input", () => {
  CfMsg.style.display = "block";

  if (confirmPassword.value.length >= 8) {
    CfMsg.textContent = "Password length is valid";
    CfMsg.className = "match";
  } else {
    CfMsg.textContent = `Password needs ${8 - confirmPassword.value.length} more!`;
    CfMsg.className = "notMatch";
  }

  if (confirmPassword.value.length >= 10) {
    CfMsg.textContent = "Password is too long";
    CfMsg.className = "notMatch";
  }
});

const fields = document.querySelectorAll(
  ".formBox .form input#password, .formBox .form input#confirmPassword, .formBox .form textarea"
);

fields.forEach((field) => {
  field.style.color = "#efefef";
});

const style = document.createElement("style");
style.textContent = `
  .formBox .form input.active::placeholder {
    color: #0a1512;
  }
`;
document.head.appendChild(style);

function checkPw() {
  const good = "#66cc85";
  const bad = "#f71919";

  if (password.value === confirmPassword.value) {
    confirmPassword.style.backgroundColor = good;
    confirmPassword.classList.remove("active");
    CfMsg.textContent = " ";
    return true;
  } else {
    confirmPassword.classList.add("active");
    confirmPassword.style.backgroundColor = bad;
    password.style.backgroundColor = good;
    CfMsg.textContent = "Password does not match";
    CfMsg.className = "notMatch";
    return false;
  }
}

const signUpBtn = document.querySelector(".signUp");
const Name = document.getElementById("name"),
      email = document.getElementById("email"),
      msgModal = document.getElementById("msgModal"),
      headMsg = document.getElementById("headMsg"),
      subMsg = document.getElementById("subMsg"),
      okayBtn = document.getElementById("okayBtn");

let isSignUpSuccess = false;

function showMsg(title, subTitle, color, success = false) {
  msgModal.classList.add("show");
  isSignUpSuccess = success;
  headMsg.textContent = title;
  headMsg.style.color = color;
  subMsg.textContent = subTitle;
}

signUpBtn.addEventListener("click", async () => {
  if (!checkPw()) {
    showMsg("Error", "Passwords do not match", "#ff0000", false);
    return;
  }

  try {
    const { data, error } = await sb.auth.signUp({
      email: email.value.trim(),
      password: password.value,
      options: {
        data: { name: Name.value.trim() },
      },
    });

    if (error) {
      showMsg("Error", error.message, "#ff0000", false);
      return;
    }

    const msgText = data.session
      ? "Account created!"
      : "Check your email to confirm your account, then sign in.";
    showMsg("Success", msgText, "#52FF5D", true);
  } catch (error) {
    showMsg("Error", error.message || "Sign-up failed", "#ff0000", false);
  }
});

okayBtn.addEventListener("click", (e) => {
  msgModal.classList.remove("show");

  if (isSignUpSuccess) {
    e.preventDefault();
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "../../index.html";
    }, 500);
  } else {
    Name.value = "";
    email.value = "";
    password.value = "";
    confirmPassword.value = "";
    confirmPassword.style.backgroundColor = "";
    password.style.backgroundColor = "";
    confirmPassword.classList.remove("active");
    pwMsg.style.display = "none";
    CfMsg.style.display = "none";
  }
});