// ===== Variables: store references to HTML elements =====
const themeBtn = document.getElementById("themeBtn");
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");
const topBtn = document.getElementById("topBtn");
const allLinks = document.querySelectorAll("a");

let darkMode = false;

// ===== Feature 1: Dark / Light mode button =====
function toggleTheme() {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.style.backgroundColor = "#121212";
    document.body.style.color = "#f1f1f1";
    themeBtn.textContent = "Switch to Light Mode";
    for (let i = 0; i < allLinks.length; i++) {
      allLinks[i].style.color = "#8ab4f8";   // lighter links so they can be read
    }
  } else {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    themeBtn.textContent = "Switch to Dark Mode";
    for (let i = 0; i < allLinks.length; i++) {
      allLinks[i].style.color = "";          // back to default link colour
    }
  }
}
themeBtn.addEventListener("click", toggleTheme);

// ===== Feature 2: Contact form email check =====
function checkEmail(event) {
  event.preventDefault();               // stop the form from submitting
  const email = emailInput.value.trim();
  formSuccess.textContent = "";

  if (email === "") {
    emailError.textContent = "Error: Email cannot be empty.";
  } else if (!email.includes("@") || !email.includes(".") || email.indexOf("@") === 0) {
    emailError.textContent = "Error: Please enter a valid email address.";
  } else {
    emailError.textContent = "";
    formSuccess.textContent = "Thank you! Your message is ready to send.";
  }
  emailError.style.color = "red";
  formSuccess.style.color = "green";
}
contactForm.addEventListener("submit", checkEmail);

// ===== Feature 3: Back to Top button =====
topBtn.style.display = "none";          // hidden at the start
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";

function showTopButton() {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
}
window.addEventListener("scroll", showTopButton);

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
