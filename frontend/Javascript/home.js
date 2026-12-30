const addBtn = document.getElementById("addBtn"),
  dataBody = document.getElementById("dataBody"),
  amountInput = document.getElementById("amount"),
  selector = document.getElementById("selecT"),
  totalText = document.getElementById("total"),
  msgModal = document.getElementById("msgModal"),
  headMsg = document.getElementById("headMsg"),
  subMsg = document.getElementById("subMsg"),
  okayBtn = document.getElementById("okayBtn"),
  updateModal = document.getElementById("updateModal"),
  updateBtn = document.getElementById("updateBtn"),
  updateAmount = document.getElementById("updateAmount"),
  closeBtn = document.getElementById("closeBtn"),
  avatar = document.getElementById("avatar"),
  dropdown = document.getElementById("dropdown"),
  userIconName = document.getElementById("userIconName"),
  username = document.getElementById("userName"),
  usermail = document.getElementById("userMail"),
  logOut = document.getElementById("logOut"),
  profile = document.getElementById("profile"),
  profilemodal = document.getElementById("profilemodal"),
  editProfileModal = document.getElementById("editProfileModal"),
  editProfile = document.getElementById("editProfile"),
  editName=document.getElementById("editName"),
  editMail=document.getElementById("editMail"),
  saveBtn=document.getElementById("saveBtn");

const closeModal = document.querySelectorAll(".closeModal"),
  userName = document.querySelectorAll(".userName");

// getMonth() return as index
// if we take getMonth() -1 means 11-1=1 so it is november


const typedHome=new Typed('#home-typed',{
  strings: ['<span style="color:white;">Welcome to</span> Money Monitor',"Monitor all your spent"],
  typeSpeed:50,
  backSpeed:30,
  backDelay:2000,
  loop:true,
});

profile.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.remove("show");
  profilemodal.classList.add("show");
});

editProfile.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.remove("show");
  editProfileModal.classList.add("show");
});

closeModal.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    profilemodal.classList.remove("show");
    editProfileModal.classList.remove("show");
  });
});

avatar.addEventListener("click", () => {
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

const id = localStorage.getItem("id");
const userId = localStorage.getItem("userId");

if (id) {
  fetch(`${api_key}/users/${id}`)
    .then(async (r) => {
      return r.json().then((d) => ({ ok: r.ok, d }));
    })
    .then(({ ok, d }) => {
      if (ok) {
        avatar.style.display = "block";
        // userName.textContent=`${d.name.charAt(0).toUpperCase()}`;
        // userIconNamE.textContent=`${d.name.charAt(0).toUpperCase()}`;
        const initial = d.name.charAt(0).toUpperCase();

        userName.forEach((el) => {
          el.textContent = initial;
        });
        username.textContent = d.name;
        usermail.textContent = d.email;

        editName.value=d.name;
        editMail.value=d.email;
        renderTable();
      }
    });
}

saveBtn.addEventListener("click",async()=>{
  const updateProfile={
    name:editName.value,
    email:editMail.value,
  }

  fetch(`${api_key}/users/${id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(updateProfile)
  }).then(async r=>{
    return r.json().then(d=>({ok:r.ok,d}));
  }).then(({ok,d})=>{
    if(ok){
      showMsg("Success",d.msg,"#52FF5D");
      editProfileModal.classList.remove("show");
      renderInfo();
    }
  })

});

async function renderInfo(){

  fetch(`${api_key}/users/${id}`,{
    method:"GET",
    headers:{
      "Content-Type":"application/json"
    }
  }).then(async r=>{
    return r.json().then(d=>({ok:r.ok,d}));
  }).then(({ok,d})=>{
    if(ok){
      userName.forEach((el) => {
        el.textContent = d.name.charAt(0).toUpperCase();
      });

      username.textContent=d.name;
      editName.textContent=d.name;
      editProfileModal.classList.remove("show");
    }
  })
}


window.addEventListener("DOMContentLoaded", async (e) => {
  e.preventDefault();
  const id = localStorage.getItem("id");

  if (!id) {
    e.preventDefault();

    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "../../index.html";
    }, 500);
  }

  try {
    const response = await fetch(`${api_key}/users/${id}`);
    if (response.ok) {
      // const user=await response.json();
      // showMsg("Success",`Welcome back ${user.name}`,"#52FF5D");
    }
  } catch (err) {
    showMsg("Error", "Server is offline", "#ff0000");
  }
});

logOut.addEventListener("click", (e) => {
  localStorage.removeItem("userId");
  localStorage.removeItem("id");
  e.preventDefault();
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "../../index.html";
  }, 500);
});

function showMsg(title, subTitle, color) {
  msgModal.classList.add("show");
  headMsg.textContent = title;
  subMsg.textContent = subTitle;
  headMsg.style.color = color;
}

function month_key(period) {
  const now = new Date();
  const target =
    period === "last"
      ? new Date(now.getFullYear(), now.getMonth() - 1, 1)
      : now;

  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function getEntries(monthKey) {
  const raw = localStorage.getItem(`money_${monthKey}`);

  return raw ? JSON.parse(raw) : [];
}

function saveEntries(monthKey, entries) {
  localStorage.setItem(`money_${monthKey}`, JSON.stringify(entries));
}

//ឲ្យ currentId ស្មើទទេរ
let currentId = null;

function deletE(id) {
  fetch(`${api_key}/money/${id}`, {
    method: "DELETE",
  })
    .then(async (r) => {
      return r.json().then((d) => ({ ok: r.ok, d }));
    })
    .then(({ ok, d }) => {
      if (ok) {
        showMsg("Success", d.msg, "#52FF5D");
        renderTable();
      }
    });
}

function edit(id) {
  fetch(`${api_key}/money/${id}`)
    .then((r) => r.json())
    .then((data) => {
      currentId = data.id;
      updateAmount.value = data.amount;
      updateModal.classList.add("show");
    });
}

updateBtn.addEventListener("click", () => {
  const updateAmounT = {
    amount: updateAmount.value,
  };

  fetch(`${api_key}/money/${currentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateAmounT),
  })
    .then(async (r) => {
      return r.json().then((data) => ({ ok: r.ok, data }));
    })
    .then(({ ok, data }) => {
      if (ok) {
        showMsg("Success", data.msg, "#52FF5D");
        updateModal.classList.remove("show");
        renderTable();
      }
    });
});

closeBtn.addEventListener("click", () => {
  updateModal.classList.remove("show");
});

async function addEntries() {
  const raw = parseFloat(amountInput.value);
  if ((isNaN(raw) || raw <= 0) || (raw === "")) {
    showMsg("Error", "Enter number only, and empty space not accepted", "#ff0000");
    amountInput.value="";
    return;
  }


  const selectedCurrency = currencySelector.value;
  let amountToSave = raw;

  if (selectedCurrency === "rupee") {
    amountToSave = raw / currencies.rupee.rate; // INR -> USD
  } else if (selectedCurrency === "riel") {
    amountToSave = raw / currencies.riel.rate; // KHR -> USD
  }

  await fetch(`${api_key}/money/addMoney/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountToSave }),
  });

  amountInput.value = "";
  selector.value = "this";
  await renderTable();
}

addBtn.addEventListener("click", addEntries);
amountInput.addEventListener("input", (e) => {
  if (e.key === "Enter") console.log("Hello");
});
selector.addEventListener("change", renderTable);

okayBtn.addEventListener("click", () => {
  msgModal.classList.remove("show");
});

const currencySelector = document.getElementById("currency");
const filterSelector = document.getElementById("filteR");
const rates_cache_key = "money_monitor_usd_rates";
const rates_ttl_ms = 1000 * 60 * 60 * 6;

const currencies = {
  main: { rate: 1, symbol: "$", decimals: 2 },
  dollar: { rate: 1, symbol: "$", decimals: 2 },
  riel: { rate: 4100, symbol: "៛", decimals: 0 },
  rupee: { rate: 85, symbol: "₹", decimals: 0 },
};

let currentEntries = [];
let currentMonthKey = "";

function applyRate(rates) {
  if (!rates) return;
  if (typeof rates.INR === "number") currencies.rupee.rate = rates.INR;
  if (typeof rates.KHR === "number") currencies.riel.rate = rates.KHR;
}

function loadCachedRate() {
  try {
    const raw = localStorage.getItem(rates_cache_key);
    if (!raw) return false;

    const cached = JSON.parse(raw);
    applyRate(cached.rates);
    return Date.now() - cached.savedAt < rates_ttl_ms;
  } catch {
    return false;
  }
}

async function loadRates() {
  const isFresh = loadCachedRate();
  if (isFresh) return;
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();
    if (data && data.result === "success" && data.rates) {
      applyRate(data.rates);
      localStorage.setItem(
        rates_cache_key,
        JSON.stringify({ savedAt: Date.now(), rates: data.rates }),
      );
      if (currentEntries.length > 0) drawRows();
    }
  } catch (err) {
    showMsg("Error", `Using fallback/cached rates: ${err}`, "#ff0000");
  }
}

function formatCurrency(amount, currencyKey) {
  const cfg = currencies[currencyKey] || currencies.dollar;
  const converted = Number(amount) * cfg.rate;
  return `${cfg.symbol}${converted.toLocaleString(undefined, {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  })}`;
}

async function renderTable() {
  const period = selector.value;
  const res = await fetch(
    `${api_key}/money/getMoney/${userId}?period=${period}`,
  );
  const data = await res.json();

  currentEntries = data.entries || [];
  currentMonthKey = data.monthKey || "";
  drawRows();
}

currencySelector.addEventListener("change", () => {
  localStorage.setItem(`currency_${userId}`, currencySelector.value);
  drawRows();
});

loadRates();

function filterByPeriod(entries, period) {
  if (selector.value === "last" || period === "byMonth") {
    return entries;
  }

  const now = new Date();
  return entries.filter((item) => {
    const d = new Date(item.created_at);
    if (period === "byDay") {
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    }
    if (period === "byWeek") {
      const diffDays = (now - d) / (1000 * 60 * 60 * 24);
      return diffDays >= 0 && diffDays <= 7;
    }
    return true;
  });
}


// this function convert to your current time not to UTC

function formatDate(dateString) {
  if (!dateString) return "";

  

  const utcString =
    dateString.endsWith("Z") || /[+-]\d{2}:?\d{2}$/.test(dateString)
      ? dateString
      : `${dateString}Z`;

  return new Date(utcString).toLocaleString("en-IN", {
    // timeZone: "Asia/Kolkata", //time zone change where you at
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function drawRows() {
  const period = filterSelector.value; // "main", "byDay", "byWeek", "byMonth"
  const monthPeriod = selector.value; // "this", "last", etc.
  const selectedCurrency = currencySelector.value;
  const filtered = filterByPeriod(currentEntries, period);

  dataBody.innerHTML = "";
  let totalUsd = 0;

  const labelMap = {
    main: "This Month",
    byDay: "Today",
    byWeek: "This Week",
    byMonth: "This Month",
  };

  const periodLabel =
    monthPeriod === "last" ? "Last Month" : labelMap[period] || "This Month";

  if (filtered.length === 0) {
    dataBody.innerHTML = `<tr><td colspan="4" style="text-align:center;">No data found</td></tr>`;
    totalText.textContent = `Total (${periodLabel}): ${formatCurrency(0, selectedCurrency)}`;
    return;
  }

  filtered.forEach((item, index) => {
    const usd = Number(item.amount);
    totalUsd += usd;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${formatCurrency(usd, selectedCurrency)}</td>
      <td>${formatDate(item.created_at)}</td>
      <td>
        <div class="btn">
          <button type="button" id="editBtn" onclick="edit(${item.id})">Edit</button>
          <button type="button" id="deleteBtn" onclick="deletE(${item.id})">Delete</button>
        </div>
      </td>
    `;
    dataBody.appendChild(row);
  });

  totalText.textContent = `Total (${periodLabel}): ${formatCurrency(totalUsd, selectedCurrency)}`;
}

function filterByPeriod(entries, period) {
  const now = new Date();
  return entries.filter((item) => {
    const d = new Date(item.created_at);
    if (period === "byDay") {
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    }
    if (period === "byWeek") {
      const diffDays = (now - d) / (1000 * 60 * 60 * 24);
      return diffDays >= 0 && diffDays <= 7;
    }
    // default: "byMonth" or "main"
    return (
      d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
    );
  });
}

const savedCurrency = localStorage.getItem(`currency_${userId}`);
if (savedCurrency && currencies[savedCurrency]) {
  currencySelector.value = savedCurrency;
}

filterSelector.addEventListener("change", drawRows);
