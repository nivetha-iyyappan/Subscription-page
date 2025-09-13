// Mock data
let user = { name: "Guest", loggedIn: false };
let plans = [
  { id: 1, name: "Basic", price: 5, icon: "🔹" },
  { id: 2, name: "Standard", price: 10, icon: "🔸" },
  { id: 3, name: "Premium", price: 20, icon: "💎" },
];
let activeSub = null;
let history = [];
let discount = 0;
let darkMode = false;

function renderPlans() {
  const plansDiv = document.getElementById("plans");
  plansDiv.innerHTML = "";
  plans.forEach(plan => {
    const card = document.createElement("div");
    card.className = "plan-card";
    card.innerHTML = `
      <div class="plan-icon">${plan.icon}</div>
      <h3>${plan.name}</h3>
      <p>Price: $${discount ? plan.price - (plan.price * discount) / 100 : plan.price}</p>
    `;
    card.onclick = () => subscribe(plan);
    plansDiv.appendChild(card);
  });
}
renderPlans();

function updateOutput(msg) {
  document.getElementById("output").innerHTML = msg;
}

// ✅ Functions for buttons with data
function login() {
  if (!user.loggedIn) {
    user = { name: "John Doe", loggedIn: true };
    history.push("User logged in: John Doe");
    updateOutput("🔒 Welcome, John Doe! You are now logged in.");
  } else {
    updateOutput("👤 Already logged in as " + user.name);
  }
}

function viewPlans() {
  updateOutput("📜 Plans available: " + plans.map(p => `${p.name} ($${p.price})`).join(", "));
}

function subscribe(plan) {
  activeSub = plan;
  history.push(`Subscribed to ${plan.name}`);
  renderActive();
  updateOutput(`🛒 Subscribed to ${plan.name} for $${plan.price}`);
}

function subscribePlan() {
  if (plans.length > 0) subscribe(plans[0]);
}

function renew() {
  if (!activeSub) return updateOutput("❌ No active subscription to renew.");
  history.push(`Renewed ${activeSub.name}`);
  updateOutput(`🔄 Renewed ${activeSub.name} for another month.`);
}

function upgrade() {
  if (!activeSub) return updateOutput("❌ No active subscription to upgrade.");
  const higher = plans.find(p => p.price > activeSub.price);
  if (higher) {
    activeSub = higher;
    history.push(`Upgraded to ${higher.name}`);
    renderActive();
    updateOutput(`⬆️ Upgraded to ${higher.name} ($${higher.price})`);
  } else {
    updateOutput("⚡ Already on highest plan.");
  }
}

function cancel() {
  if (!activeSub) return updateOutput("❌ No active subscription to cancel.");
  history.push(`Cancelled ${activeSub.name}`);
  activeSub = null;
  renderActive();
  updateOutput("❌ Subscription cancelled.");
}

function applyDiscount() {
  discount = 20;
  history.push("Applied 20% discount");
  renderPlans();
  updateOutput("💰 20% discount applied. Plans updated.");
}

function admin() {
  updateOutput("🛠️ Admin Dashboard:<br>Users: 120<br>Active Subscriptions: 80<br>Revenue: $1200");
}

function viewHistory() {
  if (history.length === 0) return updateOutput("📖 No history yet.");
  updateOutput("📖 History:<br>" + history.join("<br>"));
}

function filterSort() {
  plans.sort((a, b) => a.price - b.price);
  renderPlans();
  updateOutput("🔍 Plans sorted by price (low → high).");
}

function toggleDarkMode() {
  darkMode = !darkMode;
  document.body.classList.toggle("dark-mode", darkMode);
  updateOutput(darkMode ? "🌙 Dark mode enabled." : "☀️ Light mode enabled.");
}

function renderActive() {
  const activeDiv = document.getElementById("active-subscription");
  if (activeSub) {
    activeDiv.innerHTML = `✅ Active Subscription: ${activeSub.name}`;
  } else {
    activeDiv.innerHTML = "";
  }
}
