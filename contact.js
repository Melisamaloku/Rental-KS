function submitForm() {
    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const email = document.getElementById("email").value;
    const number = document.getElementById("number").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const contactData = {
        name: name,
        surname: surname,
        email: email,
        number: number,
        subject: subject,
        message: message
    };

    let contacts = JSON.parse(localStorage.getItem("contactData")) || [];
    
    contacts.push(contactData);
    
    localStorage.setItem("contactData", JSON.stringify(contacts));

    emailjs.send("service_idmitl3", "template_ek5hkpa", {
        from_name: name,
        to_name: "Erion",
        subject: subject,
        message: "We accepted your data!",
        reply_to: email,
        phone: number
    })
    .then(() => {
        alert("Your message has been sent!");
    })
    .catch((error) => {
        alert("Failed to send your message. Please try again later.");
        console.error("EmailJS Error: ", error);
    });

    document.getElementById("name").value = "";
    document.getElementById("surname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("number").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("message").value = "";
}
