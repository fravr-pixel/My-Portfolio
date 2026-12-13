function sendMail() {
    const parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    };

    emailjs.send("service_3v70iei", "template_e9mbhhi", parms)
        .then(() => alert("Email sent"))
        .catch((error) => {
            console.error("Email failed:", error);
            alert("Email couldn't be sent. Check the browser console.");
        });
}