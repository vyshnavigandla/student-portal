// Toggle forms
const registerDiv = document.getElementById("registerDiv");
const loginDiv = document.getElementById("loginDiv");
const eligibilityDiv = document.getElementById("eligibilityDiv");
const surveyDiv = document.getElementById("surveyDiv");

// Toggle links
document.getElementById("showLogin").addEventListener("click", () => {
  registerDiv.classList.add("hidden");
  loginDiv.classList.remove("hidden");
});

document.getElementById("showRegister").addEventListener("click", () => {
  loginDiv.classList.add("hidden");
  registerDiv.classList.remove("hidden");
});

// Registration
document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const pass = document.getElementById("regPass").value;

  if(pass.length < 6){
    alert("Password must be at least 6 characters");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if(users.find(u => u.email === email)){
    alert("Email already registered");
    return;
  }

  users.push({name, email, pass});
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful!");
  registerDiv.classList.add("hidden");
  loginDiv.classList.remove("hidden");
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPass").value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.pass === pass);

  if(user){
    alert(`Welcome ${user.name}!`);
    loginDiv.classList.add("hidden");
    eligibilityDiv.classList.remove("hidden");
    localStorage.setItem("currentUser", JSON.stringify(user));
  } else {
    alert("Invalid email or password");
  }
});

// Eligibility check
document.getElementById("eligibilityForm").addEventListener("submit", function(e){
  e.preventDefault();
  const rank = parseInt(document.getElementById("apgecetRank").value);
  const grad = parseFloat(document.getElementById("graduationMarks").value);
  const resultDiv = document.getElementById("result");

  if(rank <= 200 && grad >= 70){
    resultDiv.textContent = "You are eligible for top colleges!";
    eligibilityDiv.classList.add("hidden");
    surveyDiv.classList.remove("hidden");
  } else if(rank <= 500 && grad >= 60){
    resultDiv.textContent = "You are eligible for mid-range colleges.";
    eligibilityDiv.classList.add("hidden");
    surveyDiv.classList.remove("hidden");
  } else {
    resultDiv.textContent = "You may only qualify for less competitive colleges.";
    eligibilityDiv.classList.add("hidden");
    surveyDiv.classList.remove("hidden");
  }
});

// Survey submission
document.getElementById("surveyForm").addEventListener("submit", function(e){
  e.preventDefault();
  const branch = document.getElementById("branch").value;
  const research = document.querySelector('input[name="research"]:checked').value;
  const comments = document.getElementById("comments").value;
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const surveys = JSON.parse(localStorage.getItem("surveys") || "[]");
  surveys.push({userEmail: user.email, branch, research, comments});
  localStorage.setItem("surveys", JSON.stringify(surveys));

  document.getElementById("surveyResult").textContent = "Survey submitted successfully!";
  document.getElementById("surveyForm").reset();
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  eligibilityDiv.classList.add("hidden");
  loginDiv.classList.remove("hidden");
  localStorage.removeItem("currentUser");
});

document.getElementById("surveyLogout").addEventListener("click", () => {
  surveyDiv.classList.add("hidden");
  loginDiv.classList.remove("hidden");
  localStorage.removeItem("currentUser");
});
