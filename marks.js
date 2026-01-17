
const modal = document.getElementById("marksModal");
const addBtn = document.querySelector(".add-btn");
const tableBody = document.querySelector("tbody");
const saveBtn = document.querySelector(".save-btn");

function openModal() {
    modal.style.display = "flex";
}
function closeModal() {
    modal.style.display = "none";
}

window.onload = () => {
    const data = JSON.parse(localStorage.getItem("marksData")) || [];
    data.forEach((item, index) => addRow(item, index + 1));
};

saveBtn.addEventListener("click", () => {
    const inputs = modal.querySelectorAll("input, select");

    const name = inputs[0].value.trim();
    const subject = inputs[1].value.trim();
    const exam = inputs[2].value;
    const total = Number(inputs[3].value);
    const marks = Number(inputs[4].value);

    if (!name || !subject || !total || !marks) {
        alert("All fields required!");
        return;
    }

    const grade = calculateGrade(marks, total);

    const marksObj = { name, subject, exam, total, marks, grade };

    saveToLocalStorage(marksObj);
    addRow(marksObj, tableBody.rows.length + 1);

    modal.querySelectorAll("input").forEach(i => i.value = "");
    closeModal();
});

function addRow(data, roll) {
    const row = document.createElement("tr");

    row.innerHTML = `
    <td>${roll}</td>
    <td>${data.name}</td>
    <td>${data.subject}</td>
    <td>${data.exam}</td>
    <td>${data.total}</td>
    <td>${data.marks}</td>
    <td><b>${data.grade}</b></td>
    `;

    tableBody.appendChild(row);
}

function calculateGrade(marks, total) {
    const percent = (marks / total) * 100;

    if (percent >= 90) return "A+";
    if (percent >= 75) return "A";
    if (percent >= 60) return "B";
    if (percent >= 45) return "C";
    return "Fail";
}

function saveToLocalStorage(obj) {
    let data = JSON.parse(localStorage.getItem("marksData")) || [];
    data.push(obj);
    localStorage.setItem("marksData", JSON.stringify(data));
}

