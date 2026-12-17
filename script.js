const students = [
  { name: "Aarav Kulkarni", id: "STU001", dept: "Computer Engineering", year: "Third Year" },
  { name: "Isha Deshmukh", id: "STU002", dept: "Information Technology", year: "Second Year" },
  { name: "Rohan Patil", id: "STU003", dept: "Mechanical Engineering", year: "Final Year" },
  { name: "Sana Shaikh", id: "STU004", dept: "Computer Engineering", year: "First Year" },
  { name: "Vedant Joshi", id: "STU005", dept: "Electronics", year: "Third Year" }
];

const faculty = [
  { name: "Dr. Neha Kulkarni", dept: "Computer Engineering", role: "HOD" },
  { name: "Prof. Amit Shah", dept: "Information Technology", role: "Assistant Professor" },
  { name: "Dr. Priya Nair", dept: "Mechanical Engineering", role: "Associate Professor" },
  { name: "Prof. Rahul Patil", dept: "Electronics", role: "Assistant Professor" }
];

const attendance = [
  { name: "Aarav Kulkarni", id: "STU001", dept: "Computer Engineering", status: "Present" },
  { name: "Isha Deshmukh", id: "STU002", dept: "Information Technology", status: "Present" },
  { name: "Rohan Patil", id: "STU003", dept: "Mechanical Engineering", status: "Absent" },
  { name: "Sana Shaikh", id: "STU004", dept: "Computer Engineering", status: "Present" }
];

const feeRecords = [
  { name: "Aarav Kulkarni", id: "STU001", amount: "₹45,000", status: "Paid" },
  { name: "Isha Deshmukh", id: "STU002", amount: "₹45,000", status: "Pending" },
  { name: "Rohan Patil", id: "STU003", amount: "₹48,000", status: "Paid" },
  { name: "Sana Shaikh", id: "STU004", amount: "₹45,000", status: "Pending" }
];

const notices = [
  { title: "End Semester Examination", detail: "The end semester examination timetable will be announced shortly.", date: "17 Dec 2026" },
  { title: "Fee Payment Reminder", detail: "Students are requested to complete their pending fee payments.", date: "15 Dec 2026" },
  { title: "Library Notice", detail: "The library will remain open until 6:00 PM this week.", date: "12 Dec 2026" }
];

const content = document.getElementById("content");
const heading = document.getElementById("page-heading");

document.getElementById("today").textContent =
  new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

function dashboardPage() {
  return `
    <div class="welcome">
      <h2>Welcome back, Admin!</h2>
      <p>Here is a quick overview of your college activities.</p>
    </div>

    <div class="cards">
      <div class="card">
        <span class="card-icon">♙</span>
        <p>Total Students</p>
        <h2>${students.length + 2445}</h2>
      </div>
      <div class="card">
        <span class="card-icon">♧</span>
        <p>Total Faculty</p>
        <h2>148</h2>
      </div>
      <div class="card">
        <span class="card-icon">◷</span>
        <p>Today's Attendance</p>
        <h2>92%</h2>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <div><h2>Recent Students</h2><p>Recently registered students</p></div>
        <button class="btn" onclick="showPage('students')">View all</button>
      </div>
      ${studentTable(students.slice(0, 4))}
    </div>

    <div class="section">
      <div class="section-header">
        <div><h2>Latest Notices</h2><p>Recent college announcements</p></div>
        <button class="btn" onclick="showPage('notices')">View all</button>
      </div>
      ${notices.slice(0, 2).map(notice => `
        <div class="notice-item">
          <h3>${notice.title}</h3>
          <p>${notice.detail}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function studentTable(list) {
  return `
    <table>
      <thead><tr><th>NAME</th><th>STUDENT ID</th><th>DEPARTMENT</th><th>YEAR</th></tr></thead>
      <tbody>
        ${list.map(student => `
          <tr>
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.dept}</td>
            <td>${student.year}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function facultyTable() {
  return `
    <table>
      <thead><tr><th>FACULTY NAME</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>STATUS</th></tr></thead>
      <tbody>${faculty.map(person => `
        <tr><td>${person.name}</td><td>${person.dept}</td><td>${person.role}</td><td><span class="status">Active</span></td></tr>
      `).join("")}</tbody>
    </table>
  `;
}

function attendanceTable() {
  return `
    <table>
      <thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>DEPARTMENT</th><th>STATUS</th></tr></thead>
      <tbody>${attendance.map(record => `
        <tr><td>${record.name}</td><td>${record.id}</td><td>${record.dept}</td>
        <td><span class="status ${record.status === "Absent" ? "absent" : ""}">${record.status}</span></td></tr>
      `).join("")}</tbody>
    </table>
  `;
}

function feesTable() {
  return `
    <table>
      <thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>FEE AMOUNT</th><th>PAYMENT STATUS</th></tr></thead>
      <tbody>${feeRecords.map(record => `
        <tr><td>${record.name}</td><td>${record.id}</td><td>${record.amount}</td>
        <td><span class="status ${record.status === "Pending" ? "pending" : ""}">${record.status}</span></td></tr>
      `).join("")}</tbody>
    </table>
  `;
}

function showPage(page) {
  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  const pages = {
    dashboard: ["Dashboard", dashboardPage()],
    students: ["Students", `
      <div class="section">
        <div class="section-header">
          <div><h2>Student Records</h2><p>Basic student information</p></div>
          <button class="btn primary" id="add-student">+ Add Student</button>
        </div>
        <input class="search" id="student-search" placeholder="Search students...">
        <div id="student-table">${studentTable(students)}</div>
      </div>
    `],
    faculty: ["Faculty", `
      <div class="section">
        <div class="section-header"><div><h2>Faculty Directory</h2><p>College teaching staff</p></div></div>
        ${facultyTable()}
      </div>
    `],
    attendance: ["Attendance", `
      <div class="cards">
        <div class="card"><p>Present Today</p><h2>92%</h2></div>
        <div class="card"><p>Absent Today</p><h2>8%</h2></div>
        <div class="card"><p>Total Students</p><h2>2,450</h2></div>
      </div>
      <div class="section">
        <div class="section-header"><div><h2>Today's Attendance</h2><p>Sample attendance records</p></div></div>
        ${attendanceTable()}
      </div>
    `],
    fees: ["Fees", `
      <div class="cards">
        <div class="card"><p>Total Fee Collection</p><h2>₹18.6 L</h2></div>
        <div class="card"><p>Paid Records</p><h2>2,100</h2></div>
        <div class="card"><p>Pending Records</p><h2>350</h2></div>
      </div>
      <div class="section">
        <div class="section-header"><div><h2>Student Fee Records</h2><p>Sample payment information</p></div></div>
        ${feesTable()}
      </div>
    `],
    notices: ["Notices", `
      <div class="section">
        <div class="section-header"><div><h2>College Notices</h2><p>Announcements and updates</p></div></div>
        ${notices.map(notice => `
          <div class="notice-item">
            <h3>${notice.title}</h3>
            <p>${notice.detail}</p>
            <p style="margin-top:7px">${notice.date}</p>
          </div>
        `).join("")}
      </div>
    `]
  };

  heading.textContent = pages[page][0];
  content.innerHTML = pages[page][1];

  if (page === "students") {
    document.getElementById("add-student").addEventListener("click", openModal);
    document.getElementById("student-search").addEventListener("input", filterStudents);
  }
}

function filterStudents(event) {
  const searchValue = event.target.value.toLowerCase();
  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(searchValue) ||
    student.id.toLowerCase().includes(searchValue) ||
    student.dept.toLowerCase().includes(searchValue)
  );
  document.getElementById("student-table").innerHTML = studentTable(filtered);
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

const modal = document.getElementById("student-modal");

function openModal() {
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}

document.getElementById("close-modal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.getElementById("student-form").addEventListener("submit", event => {
  event.preventDefault();

  const newStudent = {
    name: document.getElementById("student-name").value,
    id: document.getElementById("student-id").value,
    dept: document.getElementById("student-dept").value,
    year: "First Year"
  };

  students.push(newStudent);
  event.target.reset();
  closeModal();
  showPage("students");
});

showPage("dashboard");
