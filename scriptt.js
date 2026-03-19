function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function sendMessage(event) {
  event.preventDefault();
  document.getElementById("status").innerText = "Message sent successfully!";
}
