function addRow() {
  const tbody = document.getElementById("invoiceBody");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td><input type="text" placeholder="Service description"></td>
    <td><input type="number" value="1" min="1" onchange="calculateTotal()"></td>
    <td><input type="number" value="0" min="0" onchange="calculateTotal()"></td>
    <td class="row-total">0</td>
    <td><button onclick="removeRow(this)">X</button></td>
  `;

  tbody.appendChild(row);
}

function removeRow(button) {
  button.parentElement.parentElement.remove();
  calculateTotal();
}

function calculateTotal() {
  let subtotal = 0;
  const rows = document.querySelectorAll("#invoiceBody tr");

  rows.forEach(row => {
    const qty = row.cells[1].children[0].value;
    const price = row.cells[2].children[0].value;
    const total = qty * price;
    row.cells[3].textContent = total;
    subtotal += total;
  });

  const tax = subtotal * 0.1925;
  const grandTotal = subtotal + tax;

  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("tax").textContent = tax.toFixed(2);
  document.getElementById("grandTotal").textContent = grandTotal.toFixed(2);
}

function generateInvoice() {
  const name = document.getElementById("customerName").value;
  const email = document.getElementById("customerEmail").value;
  const phone = document.getElementById("customerPhone").value;

  const subtotal = document.getElementById("subtotal").textContent;
  const tax = document.getElementById("tax").textContent;
  const grandTotal = document.getElementById("grandTotal").textContent;

  const output = document.getElementById("output");
  output.style.display = "block";
  output.innerHTML = `
    <h2>Invoice Preview</h2>
    <p><strong>Customer:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <hr>
    <p><strong>Subtotal:</strong> ${subtotal} FCFA</p>
    <p><strong>Tax (19.25%):</strong> ${tax} FCFA</p>
    <h3><strong>Total:</strong> ${grandTotal} FCFA</h3>
  `;
}
