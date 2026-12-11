const contactForm = document.getElementById("contactForm");
const contactMessageBox = document.getElementById("contactMessageBox");
const loadApiMemberBtn = document.getElementById("loadApiMemberBtn");
const teamGrid = document.getElementById("teamGrid");

function validateContactForm(event) {
  event.preventDefault();

  const nameVal = document.getElementById("fullName").value.trim();
  const emailVal = document.getElementById("email").value.trim();
  const subjectVal = document.getElementById("subject").value;
  const weightVal = Number(document.getElementById("weight").value);
  const heightVal = Number(document.getElementById("height").value);
  const dobVal = document.getElementById("dob").value;
  const messageVal = document.getElementById("message").value.trim();

  const maleChecked = document.getElementById("genderMale").checked;
  const femaleChecked = document.getElementById("genderFemale").checked;

  const namePattern = /^[A-Za-z ]{2,40}$/;
  const emailPattern = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;

  if (!namePattern.test(nameVal)) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please enter a valid name (2 to 40 letters/spaces).";
    return;
  }

  if (!emailPattern.test(emailVal)) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please enter a valid email address.";
    return;
  }

  if (subjectVal === "") {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please choose a subject.";
    return;
  }

  if (!maleChecked && !femaleChecked) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please select your gender.";
    return;
  }

  if (weightVal < 30 || weightVal > 250 || isNaN(weightVal)) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please enter a weight between 30 and 250 kg.";
    return;
  }

  if (heightVal < 100 || heightVal > 240 || isNaN(heightVal)) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please enter a height between 100 and 240 cm.";
    return;
  }

  if (dobVal === "") {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please select your date of birth.";
    return;
  }

  if (messageVal.length < 5) {
    contactMessageBox.style.color = "red";
    contactMessageBox.textContent = "Please write a message of at least 5 characters.";
    return;
  }

  contactMessageBox.style.color = "green";
  contactMessageBox.textContent = "Thank you, " + nameVal + "! Your form passed validation.";
}

async function addTeamMemberFromApi() {
  if (!teamGrid) {
    return;
  }

  try {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const person = data.results[0];

    const fullName = person.name.first + " " + person.name.last;
    const emailText = person.email;

    teamGrid.innerHTML +=
      "<article class='card'>" +
        "<h3>" + fullName + "</h3>" +
        "<p><strong>Role:</strong> Guest Contributor (API)</p>" +
        "<p><strong>Email:</strong> " + emailText + "</p>" +
      "</article>";
  } catch (error) {
    alert("Could not load member from API right now.");
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", validateContactForm);
}

if (loadApiMemberBtn) {
  loadApiMemberBtn.addEventListener("click", addTeamMemberFromApi);
}