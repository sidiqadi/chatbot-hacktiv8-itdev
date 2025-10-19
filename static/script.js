const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  appendMessage("bot", "⏳ Gemini is thinking...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        conversation: [{ role: "user", text: userMessage }],
      }),
    });

    const data = await response.json();

    // Hapus pesan thinking
    const lastBotMsg = chatBox.querySelector(".message.bot:last-child");
    if (lastBotMsg && lastBotMsg.textContent.includes("thinking")) {
      lastBotMsg.remove();
    }

    if (data.success) {
      appendMessage("bot", data.data);
    } else {
      appendMessage("bot", "⚠️ Error: " + data.message);
    }
  } catch (error) {
    console.error(error);
    appendMessage("bot", "❌ A connection error occurred to the server.");
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
