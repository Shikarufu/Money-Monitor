const password=document.getElementById("password"),
      msg=document.getElementById("msg"),
      email=document.getElementById("email"),
      msgModal=document.getElementById("msgModal"),
      okayBtn=document.getElementById("okayBtn"),
      signUp=document.getElementById("signUp");

const signIn=document.querySelector(".signIn");
let isLogin=false;

const pw=document.querySelector(".pw");
const eye=document.getElementById("eye");

eye.addEventListener("click", function(){
  this.classList.toggle("fa-eye-slash");
  const type = pw.getAttribute("type") === "password" ? "text" : "password";
  pw.setAttribute("type", type);
});

const typedHome=new Typed('#home-typed',{
  strings: ['<span style="color:white;">Welcome to</span> Money Monitor',"Monitor all your spent"],
  typeSpeed:50,
  backSpeed:30,
  backDelay:2000,
  loop:true,
});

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
  

  

  function showMsg(title,subTitle,color,status=false){
    msgModal.classList.add("show");
    headMsg.textContent=title;
    subMsg.textContent=subTitle;
    headMsg.style.color=color;
    isLogin=status;
  }
  const emailValue = email.value.trim();
  if (!validator.isEmail(emailValue)) {
    showMsg("Error", "Email is invalid", "#ff0000", false);
    return;
  } 
  else{
    const logUser={
      email:email.value,
      password:password.value,
    }
    
    try{
      const response=await fetch(`${api_key}/users/login`,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(logUser),
      });

      const data=await response.json();
      if(response.ok){
        showMsg("Success",`Welcome back ${data.name}`,"#52FF5D",true);
        localStorage.setItem("id",data.id);
        localStorage.setItem("userId",data.id);
      }
      if(!response.ok){
        showMsg("Error",data.msg,"#ff0000",false);
      }
    }
    catch(error){
      showMsg("Error","Server is offline","#ff0000",false);
    }
  }
  
});

signUp.addEventListener("click",(e)=>{
  e.preventDefault();
  document.body.classList.add("fade-out");
  setTimeout(()=>{
    window.location.href="./frontend/HTML/signUp.html";
  },500);
});


okayBtn.addEventListener("click",(e)=>{
  msgModal.classList.remove("show");
  
  if(isLogin){
    e.preventDefault();
    document.body.classList.add("fade-out");
    setTimeout(()=>{
      window.location.href="./frontend/HTML/home.html";
    },500);
  }
  else{
    email.value="";
    password.value="";
    msg.style.display="none";
  }
});

window.addEventListener("DOMContentLoaded",()=>{
  const savedUser=localStorage.getItem("id");
  if(savedUser){
    document.body.classList.add("fade-out");
    setTimeout(()=>{
      window.location.href="./frontend/HTML/home.html";
    },500);
  }
});