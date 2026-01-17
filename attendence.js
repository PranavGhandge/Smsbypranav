let tableBody = document.querySelector("tbody");
let total = document.getElementById("total");
let present = document.getElementById("present");
let absent = document.getElementById("absent");

let presentCount = 0;
let absentCount = 0;

window.addEventListener("load", () => {
    let students = JSON.parse(localStorage.getItem("stddataa")) || [];

    total.innerText = students.length;
    present.innerText = 0;
    absent.innerText = 0;

    students.forEach(e => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${e.rollno}</td>
            <td>${e.name}</td>
            <td>${e.mobile}</td>
            <td>${e.email}</td>
            <td>
                <button class="status-btn present-btn" onclick="markPresent(this)">Present</button>
                <button class="status-btn absent-btn" onclick="markAbsent(this)">Absent</button>
            </td>
        `;

        tableBody.appendChild(tr);
    });
});

function markPresent(btn) {
    let row = btn.parentElement.parentElement;

    if (!row.classList.contains("present-row")) {
        presentCount++;
        if (row.classList.contains("absent-row")) {
            absentCount--;
        }
    }

    row.classList.add("present-row");
    row.classList.remove("absent-row");

    present.innerText = presentCount;
    absent.innerText = absentCount;
}

function markAbsent(btn) {
    let row = btn.parentElement.parentElement;

    if (!row.classList.contains("absent-row")) {
        absentCount++;
        if (row.classList.contains("present-row")) {
            presentCount--;
        }
    }

    row.classList.add("absent-row");
    row.classList.remove("present-row");

    present.innerText = presentCount;
    absent.innerText = absentCount;
}
