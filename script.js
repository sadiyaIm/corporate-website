function goContact() {
    window.location.href = "contact.html";
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page refresh

    alert("✅ Message sent successfully!");
});