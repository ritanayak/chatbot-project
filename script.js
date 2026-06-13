const RULES = [
  { pattern: /hi|hello|hey/i, responses: ["Hello! How can I help you today?", "Hey there! What's on your mind?"] },
  { pattern: /how are you/i, responses: ["I'm just a program, but I'm running smoothly! How about you?"] },
  { pattern: /my name is (.+)/i, responses: ["Nice to meet you, {0}!", "Hi {0}, glad you're here!"] },
  { pattern: /what is your name/i, responses: ["I'm a simple chatbot you created!", "You can call me ChatBot."] },
  { pattern: /weather/i, responses: ["I can't check the weather, but I hope it's nice where you are!"] },
  { pattern: /thank you|thanks/i, responses: ["You're welcome!", "No problem at all!"] },
  { pattern: /joke/i, responses: ["Why don't scientists trust atoms? Because they make up everything!", "I told my computer I needed a break, and it said 'No problem, I'll go to sleep.'"] },
  { pattern: /\?$/, responses: ["That's an interesting question. I'm not sure how to answer that yet!", "Hmm, I don't have an answer for that, but tell me more."] }
];

const DEFAULT_RESPONSES = [
  "I'm not sure I understand. Could you rephrase that?",
  "Interesting! Tell me more.",
  "I see. What else is on your mind?"
];

const EXIT_WORDS = ["quit", "exit", "bye", "goodbye"];

function getResponse(userInput) {
  const text = userInput.toLowerCase().trim();

  if (EXIT_WORDS.includes(text)) return null;

  for (const rule of RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      let response = rule.responses[Math.floor(Math.random() * rule.responses.length)];
      response = response.replace(/\{(\d+)\}/g, (_, idx) => match[parseInt(idx) + 1] || "");
      return response;
    }
  }

  return DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
}

function addMessage(text, sender) {
  const chatWindow = document.getElementById("chatWindow");
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function handleUserInput() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  const response = getResponse(text);
  if (response === null) {
    addMessage("Goodbye! Have a great day!", "bot");
    input.disabled = true;
    document.getElementById("sendBtn").disabled = true;
  } else {
    addMessage(response, "bot");
  }
}

document.getElementById("sendBtn").addEventListener("click", handleUserInput);
document.getElementById("userInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleUserInput();
});