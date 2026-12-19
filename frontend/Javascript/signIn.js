const password=document.getElementById("password"),
      msg=document.getElementById("msg");
const signIn=document.querySelector(".signIn");


password.addEventListener("input",()=>{
  if(password.value.length >= 8){
    msg.textContent="Password length is valid";
    msg.className="match";
  }

  else{
    msg.textContent=`Password needs ${8-password.value.length} more!`;
    msg.className="notMatch";
  }

  if(password.value.length >= 10){
    msg.textContent="Password is too long";
    msg.className="notMatch";
  }
});


