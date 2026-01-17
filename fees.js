
const modal = document.getElementById("feesModal");
const addBtn = document.querySelector(".add-btn");
const tableBody = document.querySelector("tbody");

addBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

function closeModal() {
    modal.style.display = "none";
}

window.onload = function () {
    const data = JSON.parse(localStorage.getItem("feesData")) || [];
    data.forEach(item => addRow(item));
};

document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = this.querySelectorAll("input");
    const name = inputs[0].value;
    const cls = inputs[1].value;
    const total = Number(inputs[2].value);
    const paid = Number(inputs[3].value);

    const pending = total - paid;
    const status = pending === 0 ? "Paid" : "Pending";

    const feesObj = { name, cls, total, paid, pending, status };

    saveToLocalStorage(feesObj);
    addRow(feesObj);

    this.reset();
    closeModal();
});

function addRow(data) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${tableBody.rows.length + 1}</td>
        <td>${data.name}</td>
        <td>${data.cls}</td>
        <td>₹${data.total}</td>
        <td>₹${data.paid}</td>
        <td>₹${data.pending}</td>
        <td>
            <span class="${data.status === "Paid" ? "badge-paid" : "badge-pending"}">
                ${data.status}
            </span>
        </td>
        <td>
            ${data.status === "Pending"
            ? `<button class="action-btn pay" onclick="payFees(this)">Pay</button>`
            : ""}
        </td>
`;

    tableBody.appendChild(row);
}

function payFees(btn) {
    const row = btn.parentElement.parentElement;
    const roll = row.cells[0].innerText - 1;

    let data = JSON.parse(localStorage.getItem("feesData"));
    data[roll].paid = data[roll].total;
    data[roll].pending = 0;
    data[roll].status = "Paid";

    localStorage.setItem("feesData", JSON.stringify(data));

    row.cells[4].innerText = row.cells[3].innerText;
    row.cells[5].innerText = "₹0";
    row.cells[6].innerHTML = `<span class="badge-paid">Paid</span> `;
    btn.remove();
}

function saveToLocalStorage(obj) {
    let data = JSON.parse(localStorage.getItem("feesData")) || [];
    data.push(obj);
    localStorage.setItem("feesData", JSON.stringify(data));
}

