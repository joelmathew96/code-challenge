const priceUrl = "https://interview.switcheo.com/prices.json";
const iconBase = "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/";

const fromSelect = document.getElementById("from-token");
const toSelect = document.getElementById("to-token");
const inputAmount = document.getElementById("input-amount");
const outputAmount = document.getElementById("output-amount");
const rateInfo = document.getElementById("rate-info");
const errorMsg = document.getElementById("error-msg");
const swapBtn = document.getElementById("swap-direction");
const form = document.getElementById("swap-form");
const fromIcon = document.getElementById("from-icon");
const toIcon = document.getElementById("to-icon");

const successMsg = document.createElement("p");
successMsg.className = "success";
form.appendChild(successMsg);

let prices = {};

function setTokenIcon(imgEl, symbol) {
  imgEl.src = `${iconBase}${symbol}.svg`;
  imgEl.onerror = () => (imgEl.style.display = "none");
  imgEl.onload = () => (imgEl.style.display = "block");
}

async function loadPrices() {
  try {
    const res = await fetch(priceUrl);
    const data = await res.json();
    data.forEach(t => t.price && (prices[t.currency] = t.price));
    populateDropdowns();
  } catch {
    errorMsg.textContent = "Failed to load token prices.";
  }
}

function populateDropdowns() {
  Object.keys(prices).forEach(token => {
    fromSelect.add(new Option(token, token));
    toSelect.add(new Option(token, token));
  });

  fromSelect.selectedIndex = 0;
  toSelect.selectedIndex = 1;
  setTokenIcon(fromIcon, fromSelect.value);
  setTokenIcon(toIcon, toSelect.value);
  updateConversion();
}

function updateConversion() {
  errorMsg.textContent = "";
  successMsg.textContent = "";

  const from = fromSelect.value;
  const to = toSelect.value;
  const amount = parseFloat(inputAmount.value);

  if (!amount || amount <= 0) {
    outputAmount.value = "";
    rateInfo.textContent = "";
    return;
  }

  if (from === to) {
    errorMsg.textContent = "Currencies must be different.";
    return;
  }

  const rate = prices[to] / prices[from];
  outputAmount.value = (amount * rate).toFixed(6);
  rateInfo.textContent = `1 ${from} = ${rate.toFixed(6)} ${to}`;
}

swapBtn.addEventListener("click", () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  setTokenIcon(fromIcon, fromSelect.value);
  setTokenIcon(toIcon, toSelect.value);
  updateConversion();
});

inputAmount.addEventListener("input", updateConversion);
fromSelect.addEventListener("change", () => { setTokenIcon(fromIcon, fromSelect.value); updateConversion(); });
toSelect.addEventListener("change", () => { setTokenIcon(toIcon, toSelect.value); updateConversion(); });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorMsg.textContent = "";
  successMsg.textContent = "";

  if (!inputAmount.value || !outputAmount.value) {
    errorMsg.textContent = "Enter a valid amount.";
    return;
  }

  const btn = document.querySelector(".confirm-btn");
  btn.classList.add("loading");
  btn.textContent = "Processing...";

  await new Promise(r => setTimeout(r, 1500));

  if (Math.random() < 0.1) {
    errorMsg.textContent = "Swap failed. Please try again.";
  } else {
    successMsg.textContent = `✅ Swap successful!`;
    form.reset();
    outputAmount.value = "";
    rateInfo.textContent = "";
  }

  btn.classList.remove("loading");
  btn.textContent = "CONFIRM SWAP";
});

loadPrices();