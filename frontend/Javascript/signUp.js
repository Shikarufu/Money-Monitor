const password=document.getElementById("password"),
      pwMsg=document.getElementById("pwMsg"),
      confirmPassword=document.getElementById("confirmPassword"),
      CfMsg=document.getElementById("CfMsg");

password.addEventListener("input",()=>{
  if(password.value.length >= 8){
    pwMsg.textContent="Password length is valid";
    pwMsg.className="match";
  }
  else{
    pwMsg.textContent=`Password needs ${8-password.value.length} more!`;
    pwMsg.className="notMatch";
  }

  if(password.value.length >= 10){
    pwMsg.textContent=`Password is too long`;
    pwMsg.className="notMatch";
  }
});


confirmPassword.addEventListener("input",()=>{
  if(confirmPassword.value.length >= 8){
    CfMsg.textContent="Password length is valid";
    CfMsg.className="match";
  }
  else{
    CfMsg.textContent=`Password needs ${8-confirmPassword.value.length} more!`;
    CfMsg.className="notMatch";
  }

  if(confirmPassword.value.length >= 10){
    CfMsg.textContent=`Password is too long`;
    CfMsg.className="notMatch";
  }
});
const fields = document.querySelectorAll(".formBox .form input#password, .formBox .form input#confirmPassword, .formBox .form textarea");

fields.forEach(field => {
  field.style.color = "#efefef";
});

const style=document.createElement("style");
style.textContent=`
  .formBox .form  input.active::placeholder{
    color: #0a1512;
  }
`;
document.head.appendChild(style);

function checkPw(){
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