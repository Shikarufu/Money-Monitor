const password = document.getElementById("password"),
  pwMsg = document.getElementById("pwMsg"),
  confirmPassword = document.getElementById("confirmPassword"),
  CfMsg = document.getElementById("CfMsg"),
  backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "../../index.html";
  }, 500);
});


const pw=document.querySelector(".pw"),
      cf=document.querySelector(".cf");
const eye=document.getElementById("eye")
      eyeConfirm=document.getElementById("eyeCf");

eye.addEventListener("click", function(){
  this.classList.toggle("fa-eye-slash");
  const type = pw.getAttribute("type") === "password" ? "text" : "password";
  pw.setAttribute("type", type);
});

eyeConfirm.addEventListener("click", function(){
  this.classList.toggle("fa-eye-slash");
  const type = cf.getAttribute("type") === "password" ? "text" : "password";
  cf.setAttribute("type", type);
});


const typedHome=new Typed('#home-typed',{
  strings: ['<span style="color:white;">Welcome to</span> Money Monitor',"Monitor all your spent"],
  typeSpeed:50,
  backSpeed:30,
  backDelay:2000,
  loop:true,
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
    pwMsg.textContent = `Password is too long`;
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
    CfMsg.textContent = `Password is too long`;
    CfMsg.className = "notMatch";
  }
});
const fields = document.querySelectorAll(
  ".formBox .form input#password, .formBox .form input#confirmPassword, .formBox .form textarea",
);

fields.forEach((field) => {
  field.style.color = "#efefef";
});

const style = document.createElement("style");
style.textContent = `
  .formBox .form  input.active::placeholder{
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
  } else {
    confirmPassword.classList.add("active");
    confirmPassword.style.backgroundColor = bad;
    password.style.backgroundColor = good;
    CfMsg.textContent = "Passowrd does not match";
    CfMsg.className = "notMatch";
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

signUpBtn.addEventListener("click", async (e) => {
  function showMsg(title, subTitle, color, success = false) {
    msgModal.classList.add("show");
    isSignUpSuccess = success;
    headMsg.textContent = title;
    headMsg.style.color = color;
    subMsg.textContent = subTitle;
  }

  const emailValue = email.value.trim();
  if (!validator.isEmail(emailValue)) {
    showMsg("Error", "Email is invalid", "#ff0000", false);
    return;
  } 
  
  
  else {
    const createUser = {
      name: Name.value,
      email: email.value,
      password: password.value,
    };
    try {
      const response = await fetch(`${api_key}/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(createUser),
      });
      const data = await response.json();
      if (response.ok) {
        showMsg("Success", data.msg, "#52FF5D", true);
      }
      if (!response.ok) {
        showMsg("Error", data.msg, "#ff0000", false);
      }
    } catch (error) {
      showMsg("Error", "Server is offline", "#ff0000", false);
    }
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
