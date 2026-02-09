function calculatePayroll() {
  let name = document.getElementById("name").value;
  let rate = Number(document.getElementById("rate").value);
  let hours = Number(document.getElementById("hours").value);

  let grossPay = rate * hours;
  let annualPay = grossPay * 12;

  let tax = 0;
  let sss = 0;
  let philHealth = 0;
  let pagIbig = 0;
  let netPay = grossPay;

  let deductionStatus = "EXEMPT";

  if (annualPay >= 250000) {
    tax = grossPay * 0.20;
    sss = 750;
    philHealth = 500;
    pagIbig = 800;

    netPay = grossPay - tax - sss - philHealth - pagIbig;
    deductionStatus = "WITH DEDUCTIONS";
  }

 document.getElementById("payslip").innerHTML = `
  <div class="payslip-header">
    <h3>Payslip</h3>
    <span class="badge ${annualPay >= 250000 ? "taxed" : "exempt"}">
      ${deductionStatus}
    </span>
  </div>

  <p><strong>Employee:</strong> ${name}</p>

  <table>
    <tr>
      <th>Earnings</th>
      <th>Amount</th>
    </tr>
    <tr>
      <td>Gross Pay</td>
      <td>₱${grossPay.toFixed(2)}</td>
    </tr>

    <tr>
      <th>Deductions</th>
      <th>Amount</th>
    </tr>
    <tr>
      <td>Tax</td>
      <td>${tax === 0 ? "N/A" : "₱" + tax.toFixed(2)}</td>
    </tr>
    <tr>
      <td>SSS</td>
      <td>${sss === 0 ? "N/A" : "₱" + sss}</td>
    </tr>
    <tr>
      <td>PhilHealth</td>
      <td>${philHealth === 0 ? "N/A" : "₱" + philHealth}</td>
    </tr>
    <tr>
      <td>Pag-IBIG</td>
      <td>${pagIbig === 0 ? "N/A" : "₱" + pagIbig}</td>
    </tr>

    <tr class="total">
      <td>Net Pay</td>
      <td>₱${netPay.toFixed(2)}</td>
    </tr>
  </table>
`;

}
