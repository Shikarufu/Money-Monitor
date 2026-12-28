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
      username = document.getElementById("username"),
      usermail = document.getElementById("usermail"),
      logOut = document.getElementById("logOut"),
      currencySelector = document.getElementById("currency"),
      filterSelector = document.getElementById("filteR");



const rates_cache_key = "money_monitor_usd_rates";
const rates_ttl_ms = 1000 * 60 * 60 * 6;

const currencies = {
  main: { rate: 1, symbol: "$", decimals: 2 },
  dollar: { rate: 1, symbol: "$", decimals: 2 },
  riel: { rate: 4100, symbol: "៛", decimals: 0 },
  rupee: { rate: 85, symbol: "₹", decimals: 0 },
};

let userId = null;
let currentId = null;
let currentEntries = [];
let currentMonthKey = "";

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

function showMsg(title, subTitle, color) {
  msgModal.classList.add("show");
  headMsg.textContent = title;
  subMsg.textContent = subTitle;
  headMsg.style.color = color;
}

function month_key(period) {
  const now = new Date();
  const target = period === "last" ? new Date(now.getFullYear(), now.getMonth() - 1, 1) : now;
  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

closeBtn.addEventListener("click", () => {
  updateModal.classList.remove("show");
});

async function initAuth() {
  const { data: { session }, error } = await sb.auth.getSession();
  if (error || !session) {
    window.location.href = "../../index.html";
    return;
  }

  userId = session.user.id;
  const email = session.user.email || "";
  const name = session.user.user_metadata?.name || email.split("@")[0] || "User";

  avatar.style.display = "block";
  userIconName.textContent = name.charAt(0).toUpperCase();
  username.textContent = name;
  usermail.textContent = email;

  const savedCurrency = localStorage.getItem(`currency_${userId}`);
  if (savedCurrency && currencies[savedCurrency]) {
    currencySelector.value = savedCurrency;
  }

  await renderTable();
}

logOut.addEventListener("click", async (e) => {
  e.preventDefault();
  await sb.auth.signOut();
  localStorage.removeItem("userId");
  localStorage.removeItem("id");
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "../../index.html";
  }, 500);
});

async function deletE(id) {
  const { error } = await sb
    .from("money_entries")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    showMsg("Error", error.message, "#ff0000");
    return;
  }
  showMsg("Success", "Deleted", "#52FF5D");
  await renderTable();
}

async function edit(id) {
  const { data, error } = await sb
    .from("money_entries")
    .select("id, amount")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (error || !data) {
    showMsg("Error", error?.message || "Entry not found", "#ff0000");
    return;
  }
  currentId = data.id;
  updateAmount.value = data.amount;
  updateModal.classList.add("show");
}

updateBtn.addEventListener("click", async () => {
  const nextAmount = parseFloat(updateAmount.value);
  if (isNaN(nextAmount) || nextAmount <= 0) {
    showMsg("Error", "Enter number only", "#ff0000");
    return;
  }

  const { error } = await sb
    .from("money_entries")
    .update({ amount: nextAmount })
    .eq("id", currentId)
    .eq("user_id", userId);

  if (error) {
    showMsg("Error", error.message, "#ff0000");
    return;
  }
  showMsg("Success", "Updated", "#52FF5D");
  updateModal.classList.remove("show");
  await renderTable();
});

async function addEntries() {
  const raw = parseFloat(amountInput.value);
  if (isNaN(raw) || raw <= 0) {
    showMsg("Error", "Enter number only", "#ff0000");
    return;
  }

  const selectedCurrency = currencySelector.value;
  let amountToSave = raw;
  if (selectedCurrency === "rupee") {
    amountToSave = raw / currencies.rupee.rate;
  } else if (selectedCurrency === "riel") {
    amountToSave = raw / currencies.riel.rate;
  }

  const { error } = await sb
    .from("money_entries")
    .insert({ user_id: userId, amount: amountToSave });

  if (error) {
    showMsg("Error", error.message, "#ff0000");
    return;
  }

  amountInput.value = "";
  selector.value = "this";
  await renderTable();
}

async function renderTable() {
  if (!userId) return;
  const { data, error } = await sb
    .from("money_entries")
    .select("id, amount, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    showMsg("Error", error.message, "#ff0000");
    return;
  }

  currentEntries = data || [];
  currentMonthKey = month_key(selector.value);
  drawRows();
}

addBtn.addEventListener("click", addEntries);
selector.addEventListener("change", renderTable);
okayBtn.addEventListener("click", () => {
  msgModal.classList.remove("show");
});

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
        JSON.stringify({ savedAt: Date.now(), rates: data.rates })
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
    maximumFractionDigits: cfg.decimals
  })}`;
}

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

function drawRows() {
  const period = filterSelector.value;
  const monthPeriod = selector.value;
  const selectedCurrency = currencySelector.value;
  const filtered = filterByPeriod(currentEntries, period);

  dataBody.innerHTML = "";
  let totalUsd = 0;

  const labelMap = {
    main: "This Month",
    byDay: "Today",
    byWeek: "This Week",
    byMonth: "This Month"
  };

  const periodLabel =
    monthPeriod === "last"
      ? "Last Month"
      : labelMap[period] || "This Month";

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
      <td>${item.created_at}</td>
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

currencySelector.addEventListener("change", () => {
  if (userId) {
    localStorage.setItem(`currency_${userId}`, currencySelector.value);
  }
  drawRows();
});

filterSelector.addEventListener("change", drawRows);

loadRates();
initAuth();