function sendMessage() {
    const input = document.getElementById("userInput");
    const messages = document.getElementById("messages");
    const userText = input.value.toLowerCase();

    if (!userText) return;

    messages.innerHTML += `<p><strong>You:</strong> ${input.value}</p>`;

    let response = "I can tell you about Sanele's background, experience, skills, or initiatives.";

    if (userText.includes("who") || userText.includes("background")) {
        response = "Sanele Ngwenya is an IT Technician at the Department of Home Affairs with prior experience as an Immigration Officer and service in the South African Navy.";
    }
    else if (userText.includes("experience")) {
        response = "Sanele has experience in IT support, networking, system troubleshooting, and public-sector operations within Home Affairs.";
    }
    else if (userText.includes("skills")) {
        response = "His skills include Spring Boot, system support, networking, databases, troubleshooting, and customer-focused service delivery.";
    }
    else if (userText.includes("hava")) {
        response = "HAVA is a proposed Home Affairs Virtual Assistant aimed at improving public service delivery through digital interaction.";
    }
    else if (userText.includes("vericon")) {
        response = "VERICON is a verification and compliance framework concept within the Mobility environment.";
    }
    else if (userText.includes("hire")) {
        response = "Sanele brings technical expertise, government operational insight, discipline, and a strong problem-solving mindset.";
    }

    messages.innerHTML += `<p><strong>Assistant:</strong> ${response}</p>`;
    input.value = "";
}