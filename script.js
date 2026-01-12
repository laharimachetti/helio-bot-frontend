const chatBox = document.getElementById("chatBox");

/* Format bot text */
function formatBotText(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br><br>");
}

/* Bot message */
function addBotMessage(text) {
    const row = document.createElement("div");
    row.className = "message-row bot";

    row.innerHTML = `
        <div class="avatar bot-avatar">🤖</div>
        <div class="bot-msg">${formatBotText(text)}</div>
    `;

    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
}

/* User message */
function addUserMessage(text) {
    const row = document.createElement("div");
    row.className = "message-row user";

    row.innerHTML = `
        <div class="user-msg">${text}</div>
        <div class="avatar">👤</div>
    `;

    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
}

/* Send message */
async function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    if (!message) return;

    addUserMessage(message);
    input.value = "";

    try {
        const response = await fetch("https://heliobotbackend-production.up.railway.app/webhook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session: "frontend-user-1",
                message: message
            })
        });

        const data = await response.json();
        addBotMessage(data.fulfillmentText || "Sorry, I didn’t understand that.");

    } catch (error) {
        console.error(error);
        addBotMessage("⚠️ Server error. Please try again.");
    }
}

// Send message on Enter key press
document.getElementById("userInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();   // prevent new line
        sendMessage();        // send chat
    }
});
