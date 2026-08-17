
    let totalClasses = 0;
    let presentCount = 0;
    let absentCount = 0;
    
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username == "student" && password == "1234") {

        window.location.href = "student.html";

    }

    else if (username == "teacher" && password == "1234") {

        window.location.href = "teacher.html";

    }

    else {

        alert("Invalid Username or Password");

    }

}
function updateSummary() {

    document.getElementById("totalClasses").innerText = totalClasses;
    document.getElementById("presentCount").innerText = presentCount;
    document.getElementById("absentCount").innerText = absentCount;

    let percentage = 0;

    if(totalClasses > 0){
        percentage = (presentCount / totalClasses) * 100;
    }

    document.getElementById("attendancePercentage").innerText =
        percentage.toFixed(2) + "%";
}


function markPresent(id){

    let cell = document.getElementById(id);

    if(cell.innerText != "Present"){
        cell.innerText = "Present";
        presentCount++;
        totalClasses++;
        updateSummary();
    }

}
function markAbsent(id){

    let cell = document.getElementById(id);

    if(cell.innerText != "Absent"){
        cell.innerText = "Absent";
        absentCount++;
        totalClasses++;
        updateSummary();
    }

}
function updatePercentage(){

    let percentage = (present / total) * 100;

    if(total == 0){
        percentage = 0;
    }

    document.getElementById("percentage").innerHTML =
        percentage.toFixed(2) + "%";

}
function addStudent() {

    let name = document.getElementById("studentName").value;

    if(name == ""){
        alert("Enter Student Name");
        return;
    }

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.innerHTML = `
        <td>${name}</td>
        <td>Not Marked</td>
        <td>
            <button>Present</button>
            <button>Absent</button>
        </td>
    `;

    document.getElementById("studentName").value = "";
}
function deleteStudent(button){

    let row = button.parentNode.parentNode;

    row.remove();

}
function updateSummary() {

    document.getElementById("totalClasses").innerText = totalClasses;

    document.getElementById("presentCount").innerText = presentCount;

    document.getElementById("absentCount").innerText = absentCount;

    let percentage = 0;

    if(totalClasses > 0){
        percentage = (presentCount / totalClasses) * 100;
    }

    document.getElementById("attendancePercentage").innerText =
    percentage.toFixed(2) + "%";

}