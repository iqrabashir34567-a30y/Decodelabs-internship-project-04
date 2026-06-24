const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");
const message = document.getElementById("message");
const successMessage = document.getElementById("successMessage");
const totalStudents = document.getElementById("totalStudents");
const submitBtn = document.getElementById("submitBtn");

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

displayStudents(students);
updateCounter();

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        age: document.getElementById("age").value,
        studentClass: document.getElementById("studentClass").value,
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
    };

    if (editIndex === -1) {
        students.push(student);
        showMessage("✔ Student Added Successfully!");
    }
    else {
        students[editIndex] = student;
        editIndex = -1;
        submitBtn.innerHTML = "Add Student";
        showMessage("✔ Student Updated Successfully!");
    }

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents(students);
    updateCounter();

    form.reset();

});

function displayStudents(data) {

    table.innerHTML = "";

    data.forEach((student, index) => {

        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.rollNo}</td>
            <td>${student.studentClass}</td>
            <td>${student.age}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>
                <button class="edit-btn"
                onclick="editStudent(${index})">
                Edit
                </button>

                <button class="delete-btn"
                onclick="deleteStudent(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

}

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents(students);

        updateCounter();

    }

}

function editStudent(index) {

    document.getElementById("name").value = students[index].name;
    document.getElementById("rollNo").value = students[index].rollNo;
    document.getElementById("age").value = students[index].age;
    document.getElementById("studentClass").value = students[index].studentClass;
    document.getElementById("gender").value = students[index].gender;
    document.getElementById("email").value = students[index].email;
    document.getElementById("phone").value = students[index].phone;
    document.getElementById("address").value = students[index].address;

    editIndex = index;

    submitBtn.innerHTML = "Update Student";

}

search.addEventListener("keyup", function () {

    let value = search.value.toLowerCase();

    let filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(value)
    );

    displayStudents(filteredStudents);

    if (filteredStudents.length === 0 && value !== "") {
        message.innerHTML = "❌ Student not found!";
    }
    else {
        message.innerHTML = "";
    }

});

function updateCounter() {

    totalStudents.innerHTML = students.length;

}

function showMessage(text) {

    successMessage.style.display = "block";
    successMessage.innerHTML = text;

    setTimeout(() => {

        successMessage.style.display = "none";

    }, 3000);

}