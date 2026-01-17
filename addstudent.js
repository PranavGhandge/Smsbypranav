let stdname = document.getElementById("stdname");
let stdroll = document.getElementById("stdroll");
let stdclass = document.getElementById("stdclass");
let stdyear = document.getElementById("stdyear");
let stdphone = document.getElementById("stdphone");
let stdemail = document.getElementById("stdemail");
let btn = document.querySelector(".btn");
let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault()

    if (stdname.value.trim().length == 0) {
        stdname.style.border = "2px solid red";
    }
    if (stdroll.value.trim().length == 0) {
        stdroll.style.border = "2px solid red";
    }
    if (stdclass.value.trim().length == 0) {
        stdclass.style.border = "2px solid red";
    }
    if (stdyear.value.trim().length == 0) {
        stdyear.style.border = "2px solid red";
    }
    if (stdphone.value.trim().length == 0) {
        stdphone.style.border = "2px solid red";
    }
    if (stdemail.value.trim().length == 0) {
        stdemail.style.border = "2px solid red";
    }
    else {
        setTimeout(() => {
            window.location.replace("all-student.html")
        }, 500);
    }

    let stddata = {
        rollno: stdroll.value,
        name: stdname.value,
        mobile: stdphone.value,
        email: stdemail.value,
        class: stdclass.value,
    }

    let storag = JSON.parse(localStorage.getItem("stddataa")) || [];
    storag.push(stddata)
    localStorage.setItem("stddataa", JSON.stringify(storag))

})

function removeborder(a) {
    a.style.border = "1px solid #ccc"
}

stdname.addEventListener("input", () => removeborder(stdname))
stdclass.addEventListener("input", () => removeborder(stdclass))
stdroll.addEventListener("input", () => removeborder(stdroll))
stdyear.addEventListener("input", () => removeborder(stdyear))
stdphone.addEventListener("input", () => removeborder(stdphone))
stdemail.addEventListener("input", () => removeborder(stdemail))