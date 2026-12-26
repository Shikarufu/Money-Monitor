const addBtn=document.getElementById("addBtn"),
      dataBody=document.getElementById("dataBody"),
      amountInput=document.getElementById("amount"),
      selector=document.getElementById("selecT"),
      totalText=document.getElementById("total"),
      msgModal=document.getElementById("msgModal"),
      headMsg=document.getElementById("headMsg"),
      subMsg=document.getElementById("subMsg"),
      okayBtn=document.getElementById("okayBtn"),
      updateModal=document.getElementById("updateModal"),
      updateBtn=document.getElementById("updateBtn"),
      updateAmount=document.getElementById("updateAmount"),
      closeBtn=document.getElementById("closeBtn"),
      avatar=document.getElementById("avatar"),
      dropdown=document.getElementById("dropdown"),
      userIconName=document.getElementById("userIconName"),
      username=document.getElementById("username"),
      usermail=document.getElementById("usermail"),
      logOut=document.getElementById("logOut");


// getMonth() return as index
// if we take getMonth() -1 means 11-1=1 so it is november


avatar.addEventListener("click",()=>{
  dropdown.classList.add("show");
});

document.addEventListener("click", (e) => {
  if (
    dropdown.classList.contains("show") &&
    !dropdown.contains(e.target) &&
    !avatar.contains(e.target)
  ) {
    dropdown.classList.remove("show");
  }
});


const id=localStorage.getItem("id");

if(id){
  fetch(`http://localhost:8082/api/users/${id}`)
  .then(async r=>{
    return r.json().then(d=>({ok:r.ok,d}));
  })
  .then(({ok,d})=>{
    if(ok){
      userIconName.textContent=`${d.name.charAt(0).toUpperCase()}`;
      username.textContent=d.name;
      usermail.textContent=d.email;
    }
  });
}

function showMsg(title,subTitle,color){
  msgModal.classList.add("show");
  headMsg.textContent=title;
  subMsg.textContent=subTitle;
  headMsg.style.color=color;
}

function month_key(period){
  const now=new Date();
  const target=period === "last" ? new Date(now.getFullYear(),now.getMonth()-1,1) : now;

  const year=target.getFullYear();
  const month=String(target.getMonth()+1).padStart(2,"0");
  return `${year}-${month}`;
}

function getEntries(monthKey){
  const raw=localStorage.getItem(`money_${monthKey}`);

  return raw ? JSON.parse(raw):[];
}

function saveEntries(monthKey,entries){
  localStorage.setItem(`money_${monthKey}`,JSON.stringify(entries));
}
const api="http://localhost:8082/api/money"

async function renderTable(){
  const period=selector.value;
  // const monthKey=month_key(period);
  // const entries=getEntries(monthKey);
  const res=await fetch(`${api}/getMoney?period=${period}`);
  const data=await res.json();

  // console.log(period,monthKey,entries);
  dataBody.innerHTML=``;
  let total=0;
  const entries=data.entries || [];

  if(entries.length === 0){
    dataBody.innerHTML=`<tr><td colspan="4" style="text-align:center;">No data found</td></tr>`;
  }
  else{
    entries.forEach(item=>{
      total += Number(item.amount);
      const row =document.createElement("tr");

      row.innerHTML=`
        <td>${item.id}</td>
        <td>$${Number(item.amount).toFixed(2)}</td>
        <td>${item.created_at}</td>
        <td>
          <div class="btn">
            <button id="editBtn" onclick="edit(${item.id})">Edit</button>
            <button id="deleteBtn" onclick="deletE(${item.id})">Delete</button>
          </div>
        </td>
      `;

      dataBody.appendChild(row);
    });
  }

  totalText.textContent=`Total (${data.monthKey}): $${data.total.toFixed(2)}`;

}

//ឲ្យ currentId ស្មើទទេរ
let currentId=null;

function deletE(id){
  fetch(`${api}/${id}`,{
    method:"DELETE"
  })
  .then(async r=>{
    return r.json().then(d=>({ok:r.ok,d}));
  })
  .then(({ok,d})=>{
    if(ok){
      showMsg("Success",d.msg,"#52FF5D");
      renderTable();
    }
  })
}

function edit(id){
  fetch(`${api}/${id}`)
  .then(r=>r.json())
  .then(data=>{
    currentId=data.id;
    updateAmount.value=data.amount;
    updateModal.classList.add("show");
  });
}


updateBtn.addEventListener("click",()=>{

  const updateAmounT={
    amount:updateAmount.value,
  }

  fetch(`${api}/${currentId}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(updateAmounT)
  })
  .then(async r=>{
    return r.json().then(data=>({ok:r.ok,data}));
  })
  .then(({ok,data})=>{
    if(ok){
      showMsg("Success",data.msg,"#52FF5D");
      updateModal.classList.remove("show");
      renderTable();
    }
  })
});

closeBtn.addEventListener("click",()=>{
  updateModal.classList.remove("show");
});

async function addEntries(){
  const amount=parseFloat(amountInput.value);
  if(isNaN(amount) || (amount<=0)){
    showMsg("Error","Enter number only","#ff0000");
    return;
  }

  await fetch(`${api}/addMoney`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({amount})
  });



  amountInput.value="";
  selector.value="this";
  await renderTable();
}

addBtn.addEventListener("click",addEntries);
amountInput.addEventListener("input",(e)=>{
  if(e.key === "Enter") console.log("Hello");
});
selector.addEventListener("change",renderTable);


okayBtn.addEventListener("click",()=>{
  msgModal.classList.remove("show");
});

renderTable();
