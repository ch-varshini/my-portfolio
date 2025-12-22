// Initialize EmailJS
(function () {
  emailjs.init("oeIkIglj0ao09i83j");
})();

function sendMail() {
  let name = document.getElementById("userName").value;
  let email = document.getElementById("userEmail").value;
  let message = document.getElementById("userMessage").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill out all fields before sending.");
    return;
  }

  emailjs.send("service_gunzktp", "template_ucgizjz", {
    user_name: name,
    user_email: email,
    user_message: message
  })
  .then(function () {
    document.getElementById("successMsg").style.display = "block";
    document.getElementById("errorMsg").style.display = "none";

    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("userMessage").value = "";
  }, function () {
    document.getElementById("successMsg").style.display = "none";
    document.getElementById("errorMsg").style.display = "block";
  });
}
