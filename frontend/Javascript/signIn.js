const password = document.getElementById("password"),
      msg = document.getElementById("msg"),
      email = document.getElementById("email"),
      msgModal = document.getElementById("msgModal"),
      headMsg = document.getElementById("headMsg"),
      subMsg = document.getElementById("subMsg"),
      okayBtn = document.getElementById("okayBtn"),
      signUp = document.getElementById("signUp");

const signIn = document.querySelector(".signIn");
const sb = window.sb;
let isLogin = false;

password.addEventListener("input", () => {
  msg.style.display = "block";

  if (password.value.length >= 8) {
    msg.textContent = "Password length is valid";
    msg.className = "match";
  } else {
    msg.textContent = `Password needs ${8 - password.value.length} more!`;
    msg.className = "notMatch";
  }

  if (password.value.length >= 10) {
    msg.textContent = "Password is too long";
    msg.className = "notMatch";
  }
});

function showMsg(title, subTitle, color, status = false) {
  msgModal.classList.add("show");
  headMsg.textContent = title;
  subMsg.textContent = subTitle;
  headMsg.style.color = color;
  isLogin = status;
}

signIn.addEventListener("click", async () => {
  const cleanEmail = email.value.trim();
  const cleanPassword = password.value;

  if (!cleanEmail || !cleanPassword) {
    showMsg("Error", "Please enter email and password", "#ff0000", false);
    return;
  }

  try {
    const { data, error } = await sb.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (error) {
      showMsg("Error", error.message, "#ff0000", false);
      return;
    }

    const displayName =
      data.user?.user_metadata?.name ||
      data.user?.email?.split("@")[0] ||
      "there";

    localStorage.setItem("userId", data.user.id);
    showMsg("Success", `Welcome back ${displayName}`, "#52FF5D", true);
  } catch (error) {
    showMsg("Error", error.message || "Sign-in failed", "#ff0000", false);
  }
});

signUp.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "./frontend/HTML/signUp.html";
  }, 500);
});

okayBtn.addEventListener("click", (e) => {
  msgModal.classList.remove("show");

  if (isLogin) {
    e.preventDefault();
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "./frontend/HTML/home.html";
    }, 500);
  } else {
    email.value = "";
    password.value = "";
    msg.style.display = "none";
  }
});