document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    alert("Please fill in all the details.");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email with '@'.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  if (!terms) {
    alert("Please agree to the terms and conditions.");
    return;
  }

  const userData = {
    firstName,
    lastName,
    email,
  };

  localStorage.setItem("userData", JSON.stringify(userData));
 window.location.href = "result.html";

});

function resetForm() {
  document.getElementById("registerForm").reset();
}
