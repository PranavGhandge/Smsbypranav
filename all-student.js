let tableBody = document.querySelector("tbody");
let searchstd = document.getElementById("searchstd");

window.addEventListener("load", () => {
    let students = JSON.parse(localStorage.getItem("stddataa")) || [];

    tableBody.innerHTML = "";

    students.forEach((e, index) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${e.rollno}</td>
            <td>${e.name}</td>
            <td>${e.mobile}</td>
            <td>${e.email}</td>
            <td>${e.class}</td>
            <td>
                <button class="action-btn edit">Edit</button>
                <button class="action-btn delete">Delete</button>
            </td>
        `;

        tr.querySelector(".delete").addEventListener("click", () => {
            let confirmDelete = confirm("Are you sure you want to delete this student?");
            if (confirmDelete) {
                students.splice(index, 1);
                localStorage.setItem("stddataa", JSON.stringify(students));
                location.reload();
            }
        });

        tableBody.appendChild(tr);
    });

    searchstd.addEventListener("keyup", () => {
        let value = searchstd.value.toLowerCase();
        let rows = document.querySelectorAll("tbody tr");

        rows.forEach((row) => {
            let name = row.cells[1].innerText.toLowerCase();
            let rollno = row.cells[0].innerText.toLowerCase();
            let mobile = row.cells[2].innerText.toLowerCase();

            if (
                name.includes(value) ||
                rollno.includes(value) ||
                mobile.includes(value)
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
});
