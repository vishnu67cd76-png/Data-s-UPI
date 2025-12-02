// ----------------------
// SCREEN CONTROLLER
// ----------------------
function show(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(screenId).classList.remove("hidden");

  const appScreens = ["home", "send", "receive", "history"];
  if (appScreens.includes(screenId)) {
    document.getElementById("navbar").classList.remove("hidden");
  } else {
    document.getElementById("navbar").classList.add("hidden");
  }
}

// ----------------------
// LOGIN SYSTEM
// ----------------------
window.onload = () => {
  const loggedIn = localStorage.getItem("loggedIn");

  setTimeout(() => {
    if (loggedIn === "true") {
      show("home");
      updateWallet();
    } else {
      show("login");
    }
  }, 1500);
};

function goToOTP() {
  let phone = document.getElementById("phone").value;

  if (!phone || phone.length < 10) {
    alert("Enter a valid phone number");
    return;
  }

  window.generatedOTP = "123456";
  alert("Your OTP is: 123456");
  show("otp");
}

function verifyOTP() {
  let otp = document.getElementById("otpInput").value;

  if (otp !== window.generatedOTP) {
    alert("Incorrect OTP");
    return;
  }

  localStorage.setItem("loggedIn", "true");

  show("home");
  updateWallet();
}

function logout() {
  localStorage.removeItem("loggedIn");
  show("login");
}

// ----------------------
// NAVIGATION
// ----------------------
function goHome() { show("home"); updateWallet(); }
function openSend() { show("send"); }
function openReceive() { show("receive"); }
function openHistory() { show("history"); }

// ----------------------
// DATA WALLET
// ----------------------
let wallet = 1210;

function updateWallet() {
  let w = document.getElementById("wallet");
  if (w) w.innerText = wallet + " MB";
}

let selectedMB = 0;

function selectMB(mb, e) {
  selectedMB = mb;
  document.getElementById("customMB").value = mb;

  document.querySelectorAll(".options button").forEach(btn => {
    btn.classList.remove("selected");
  });

  e.target.classList.add("selected");
}

function confirmSend() {
  let num = document.getElementById("sendNumber").value;
  let amount = parseInt(document.getElementById("customMB").value);

  if (!num || !amount) {
    alert("Enter mobile number and amount.");
    return;
  }

  if (amount > wallet) {
    alert("Not enough data left.");
    return;
  }

  wallet -= amount;
  updateWallet();

  addHistory(`Sent ${amount}MB → ${num}`);

  document.getElementById("successMsg").innerText =
    `You sent ${amount}MB to ${num}`;

  show("success");
}

function activate() {
  wallet += 100;
  updateWallet();

  addHistory(`Received 100MB ← Friend`);

  document.getElementById("successMsg").innerText =
    "You activated 100MB successfully!";

  show("success");
}

// ----------------------
// HISTORY
// ----------------------
function addHistory(text) {
  let item = document.createElement("div");
  item.className = "history-item";
  item.innerText = text;

  document.getElementById("historyList").prepend(item);
}