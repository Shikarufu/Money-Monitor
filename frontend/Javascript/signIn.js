const password=document.getElementById("password"),
      msg=document.getElementById("msg"),
      email=document.getElementById("email"),
      msgModal=document.getElementById("msgModal"),
      okayBtn=document.getElementById("okayBtn");

const signIn=document.querySelector(".signIn");


password.addEventListener("input",()=>{
  msg.style.display="block";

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


signIn.addEventListener("click",async()=>{
  const logUser={
    email:email.value,
    password:password.value,
  }

  function showMsg(title,subTitle,color){
    msgModal.classList.add("show");
    headMsg.textContent=title;
    subMsg.textContent=subTitle;
    headMsg.style.color=color;
  }

  try{
    const response=await fetch("http://localhost:8082/api/users/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(logUser),
    });

    const data=await response.json();
    if(response.ok){
      showMsg("Success","Welcome!","#52FF5D");
    }
    if(!response.ok){
      showMsg("Error",data.msg,"#ff0000");
    }
  }
  catch(error){
    showMsg("Error","Server is offline","#ff0000");
  }
});


okayBtn.addEventListener("click",()=>{
  msgModal.classList.remove("show");
  email.value="";
  password.value="";
  msg.style.display="none";
});
