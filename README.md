# AlphaVault
# 🏛️ Alpha Vault

**Alpha Vault** is a premium, minimalist financial advisory web application designed to help users track their net worth, calculate the precise gap required to hit their financial targets, and evaluate their saving and investment trajectory based on real-world numbers.

---

## ✨ Core Features

* **Premium Minimalist Dashboard:** A dark, sleek, and high-contrast user interface designed to eliminate visual noise and put critical financial metrics front and center.
* **Net Worth Tracking:** Instantly aggregates liquid balances and active investments to show the user's true current financial standing.
* **Advanced Currency Formatting:** Automatically formats raw numbers with standard thousands separators and dynamic symbols (e.g., `$998,800` or `998,800 SAR`) using the native JavaScript `Intl.NumberFormat` API.
* **Emergency Buffer Measure:** A built-in advisory metric that evaluates capital runway by calculating exactly how many months the user's liquid cash can sustain their living expenses in an emergency.
* **Planned vs. Actual Timeline:** A math engine that compares the user's dream timeline against reality, generating direct feedback on whether they are running ahead of or behind schedule (in years).
* **Persistent Local Storage:** Retains all user inputs securely within the browser's `localStorage` so data persists seamlessly across page refreshes, paired with a clean system reset utility.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure for the input terminal and financial dashboard.
* **CSS3:** Modern layout architecture utilizing Flexbox, custom variables, smooth transition states, and a premium matte-black color scheme.
* **Pure JavaScript (ES6+):** Vanilla script handling the logical math engine, state persistence, DOM mutation, and mathematical edge-case safety.

---

## 🚀 How It Works

1. The user selects their preferred currency and inputs their variables (Financial Goal, Target Horizon, Liquid Cash, Investments, Income, and Expenses).
2. Upon submission, the app validates inputs, locks them into browser cache, and transitions to the secure workspace.
3. The computational engine processes these core formulas:
   * **Net Worth** = `Liquid Balances + Current Investments`
   * **Net Goal Gap** = `Target Goal - Net Worth`
   * **Monthly Savings Power** = `(Net Worth - Monthly Expenses) + Planned Monthly Investment Rate`
   * **Emergency Runway** = `Liquid Balances / Monthly Expenses`
   * **Actual Horizon** = `(Net Goal Gap / Monthly Savings Power) / 12 months`

---

## 📂 Project Structure

```text
├── index.html       # Primary structural layout & views
├── style.css        # Premium dark-theme layout & card system
└── main.js          # Main logic, equations, and state management
