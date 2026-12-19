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

const signUpBtn=document.querySelector(".signUp");
const Name=document.getElementById("name"),
      email=document.getElementById("email"),
      msgModal=document.getElementById("msgModal"),
      headMsg=document.getElementById("headMsg"),
      subMsg=document.getElementById("subMsg"),
      okayBtn=document.getElementById("okayBtn");

signUpBtn.addEventListener("click",async()=>{
  const createUser={
    name:Name.value,
    email:email.value,
    password:password.value,
  };

  try{
    const response=await fetch("http://localhost:8082/api/users/register",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(createUser),
    });
    const data=await response.json();
    if(response.ok){
      msgModal.classList.add("show");
      headMsg.textContent="Success";
      subMsg.textContent=data.msg;
    }
    if(!response.ok){
      msgModal.classList.add("show");
      headMsg.textContent="Error";
      subMsg.textContent=data.msg;
    }
  }catch(error){
    console.log("Server is offline");
  }
});


okayBtn.addEventListener("click",()=>{
  msgModal.classList.remove("show");
  Name.value="";
  email.value="";
  password.value="";
  confirmPassword.value="";
  confirmPassword.style.backgroundColor = "#ffff";
  password.style.backgroundColor = "#ffff";
  pwMsg.style.display="none";
});