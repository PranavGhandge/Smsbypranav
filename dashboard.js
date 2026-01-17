let totalemp = document.getElementById("totalemp");
let presentemp = document.getElementById("presentemp");
let absenttemp = document.getElementById("absenttemp");
let salery = document.getElementById("salery");

let student = JSON.parse(localStorage.getItem("stddataa"));

totalemp.innerText = student.length


function logout() {
    alert("Logged out successfully");
    window.location.replace("index.html")
}

let fees = JSON.parse(localStorage.getItem("feesData")) || [];
totalpending = 0
fees.forEach(xyz => {
    totalpending += Number(xyz.pending)
});
salery.innerText = totalpending
