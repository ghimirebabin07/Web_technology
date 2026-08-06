const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");

const registerBtn = document.getElementById("registerBtn");
const clearBtn = document.getElementById("clearBtn");

const output = document.getElementById("output");
const heading = document.getElementById("heading");
const formContainer = document.getElementById("formContainer");

// Register Button
registerBtn.onclick = function () {
  const name = nameInput.value;
  const age = ageInput.value;
  const email = emailInput.value;
  const department = departmentInput.value;

  if (name === "" || age === "" || email === "") {
    alert("Please fill all fields.");
    return;
  }

  output.innerHTML = `
    <p class="success">Student Registered Successfully</p>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Department:</strong> ${department}</p>
  `;
};

// Clear Button
clearBtn.onclick = function () {
  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
  departmentInput.selectedIndex = 0;
  output.textContent = "No student registered yet.";
};

// Mouse Enter
formContainer.onmouseover = function () {
  heading.textContent = "student registration form";
};

// Mouse Leave
formContainer.onmouseout = function () {
  heading.textContent = "welcome student!";
};
