// DOM Elements
const studentNameInput = document.getElementById("studentNameInput");
const addStudentBtn = document.getElementById("addStudentBtn");
const studentList = document.getElementById("studentList");
const emptyMessage = document.getElementById("emptyMessage");
const errorMsg = document.getElementById("errorMsg");

const totalCountEl = document.getElementById("totalCount");
const presentCountEl = document.getElementById("presentCount");
const absentCountEl = document.getElementById("absentCount");

// State array to hold student objects: { id, name, status }
let students = [];

// Add Student Function
function addStudent() {
  const name = studentNameInput.value.trim();

  if (!name) {
    errorMsg.textContent = "Please enter a student name.";
    return;
  }

  const isDuplicate = students.some(
    (student) => student.name.toLowerCase() === name.toLowerCase()
  );
  if (isDuplicate) {
    errorMsg.textContent = "This student is already on the list.";
    return;
  }

  errorMsg.textContent = "";

  const newStudent = {
    id: Date.now(),
    name: name,
    status: "Unmarked" // Can be 'Unmarked', 'Present', or 'Absent'
  };

  students.push(newStudent);
  studentNameInput.value = "";
  studentNameInput.focus();

  renderStudents();
}

// Mark Attendance Function
function markAttendance(id, status) {
  students = students.map((student) =>
    student.id === id ? { ...student, status: status } : student
  );
  renderStudents();
}

// Remove Student Function
function removeStudent(id) {
  students = students.filter((student) => student.id !== id);
  renderStudents();
}

// Update Summary Counts
function updateCounts() {
  const total = students.length;
  const present = students.filter((s) => s.status === "Present").length;
  const absent = students.filter((s) => s.status === "Absent").length;

  totalCountEl.textContent = total;
  presentCountEl.textContent = present;
  absentCountEl.textContent = absent;
}

// Render Student List
function renderStudents() {
  studentList.innerHTML = "";

  if (students.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";

    students.forEach((student, index) => {
      const li = document.createElement("li");
      li.className = "student-item";

      const badgeClass =
        student.status === "Present"
          ? "present"
          : student.status === "Absent"
          ? "absent"
          : "";

      li.innerHTML = `
        <div class="student-info">
          <span class="student-name">${index + 1}. ${escapeHTML(student.name)}</span>
          <span class="status-badge ${badgeClass}">${student.status}</span>
        </div>
        <div class="actions">
          <button 
            class="btn btn-present ${student.status === "Present" ? "active" : ""}" 
            onclick="markAttendance(${student.id}, 'Present')">
            Present
          </button>
          <button 
            class="btn btn-absent ${student.status === "Absent" ? "active" : ""}" 
            onclick="markAttendance(${student.id}, 'Absent')">
            Absent
          </button>
          <button 
            class="btn btn-remove" 
            onclick="removeStudent(${student.id})">
            Remove
          </button>
        </div>
      `;

      studentList.appendChild(li);
    });
  }

  updateCounts();
}

// Prevent HTML injection in student names
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Event Listeners
addStudentBtn.addEventListener("click", addStudent);

studentNameInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addStudent();
  }
});

// Initial render
renderStudents();