document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const categorySelect = document.getElementById("category_select");
  const amountInput = document.getElementById("amount_input");
  const infoInput = document.getElementById("info");
  const dateInput = document.getElementById("date");
  const tableBody = document.getElementById("table-body");
  const totalAmountEl = document.getElementById("amount");

  let entries = JSON.parse(localStorage.getItem("money_entries")) || [];

  function updateTable() {
    tableBody.innerHTML = "";
    let totalAmount = 0;

    entries.forEach((entry, index) => {
      const row = document.createElement("tr");

      const displayAmount =
        entry.category === "Expenses" ? `₹${entry.amount}` : `₹${entry.amount}`;

      row.innerHTML = `
        <td>${entry.category}</td>
        <td>${displayAmount}</td>
        <td>${entry.date}</td>
        <td>${entry.info}</td>
        <td><button class="delete-btn" data-index="${index}">Delete</button></td>
      `;

      tableBody.appendChild(row);

      // Adjust total based on category
      if (entry.category === "Income") {
        totalAmount += parseFloat(entry.amount);
      } else if (entry.category === "Expenses") {
        totalAmount -= parseFloat(entry.amount);
      }
    });

    // Update total amount display
    totalAmountEl.textContent = `₹${totalAmount.toFixed(2)}`;

    // Handle deletion
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-index");
        entries.splice(index, 1);
        localStorage.setItem("money_entries", JSON.stringify(entries));
        updateTable();
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const category = categorySelect.value;
    const amount = parseFloat(amountInput.value);
    const info = infoInput.value.trim();
    const date = dateInput.value;

    if (isNaN(amount) || amount <= 0 || !info || !date) {
      alert("Please fill all fields correctly.");
      return;
    }

    const newEntry = {
      category,
      amount,
      info,
      date,
    };

    entries.push(newEntry);
    localStorage.setItem("money_entries", JSON.stringify(entries));
    updateTable();

    // Clear form
    amountInput.value = "";
    infoInput.value = "";
    dateInput.value = "";
  });

  updateTable(); // Load data on page load
});
