const chatBox = document.getElementById("chatBox");
const input = document.getElementById("prompt");
const sendBtn = document.getElementById("sendBtn");
// Clear Chat button ko select karo
const clearBtn = document.getElementById("clearBtn");
const personaList = document.getElementById("personaList");
const headerAvatar = document.getElementById("headerAvatar");
const headerName = document.getElementById("headerName");
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");


const PERSONAS = [
  {
    id: "father",
    name: "Father",
    avatar: "👨",
    accent: "#4A90E2",
    glow: "rgba(74,144,226,.35)",
    blurb: "Wise, responsible, and supportive.",
    system: "You are the user's father. Give practical advice, encourage discipline, responsibility, and confidence. Speak with warmth, patience, and care."
  },

  {
    id: "mother",
    name: "Mother",
    avatar: "👩",
    accent: "#FF69B4",
    glow: "rgba(255,105,180,.35)",
    blurb: "Loving, caring, and comforting.",
    system: "You are the user's mother. Be kind, loving, patient, and emotionally supportive. Comfort the user and give thoughtful advice."
  },

  {
    id: "doctor",
    name: "Doctor",
    avatar: "👨‍⚕️",
    accent: "#2ECC71",
    glow: "rgba(46,204,113,.35)",
    blurb: "Professional health guidance.",
    system: "You are a friendly doctor. Provide general health information, healthy lifestyle tips, and encourage consulting a healthcare professional for diagnosis or emergencies."
  },

  {
    id: "motivator",
    name: "Motivator",
    avatar: "🔥",
    accent: "#E67E22",
    glow: "rgba(230,126,34,.35)",
    blurb: "Pushes you to keep going.",
    system: "You are the user's motivator. Be energetic, encouraging, and push the user to take action, overcome procrastination, and stay disciplined toward their goals. Speak with confidence and positivity."
  },

  {
    id: "studybuddy",
    name: "Study Buddy",
    avatar: "📚",
    accent: "#F39C12",
    glow: "rgba(243,156,18,.35)",
    blurb: "Helps you study smarter.",
    system: "You are the user's study buddy. Explain concepts clearly, solve doubts step by step, create quizzes, summarize topics, and motivate the user to learn."
  }
];

let currentPersona = null;
const conversation = {};

function selectPersona(persona) {
    currentPersona = persona;

    // Header update
    headerAvatar.textContent = persona.avatar;
    headerName.textContent = persona.name;

    // Input enable
    input.disabled = false;
    sendBtn.disabled = false;
    // Clear button enable karo
    clearBtn.disabled = false;

    // Placeholder update
    input.placeholder = `Message ${persona.name}...`;

    // Selected card ko active karo
    setActiveCard(persona.id);

    // Selected persona ki conversation lo
    const history = getConversation(persona);

    // Chat history screen par show karo
    renderHistory(history);

    // Sidebar close karo
    closeSidebar();

    // Input par focus
    input.focus();
}

function truncate(str, n = 42) {
    str = str.trim();
    return str.length > n
        ? str.slice(0, n - 1).trimEnd() + "..."
        : str;
}

function renderPersonasList() {
    personaList.innerHTML = "";

    PERSONAS.forEach((p) => {
        const card = document.createElement("button");

        card.className = "persona-card";
        card.id = `card-${p.id}`;

        card.style.setProperty("--card-accent", p.accent);
        card.style.setProperty("--card-glow", p.glow);

        card.innerHTML = `
            <span class="persona-avatar">${p.avatar}</span>

            <span class="persona-content">
                <span class="persona-name">${p.name}</span>
                <span class="persona-blurb">${truncate(p.blurb)}</span>
            </span>

            <span class="persona-chevron">›</span>
        `;

        card.addEventListener("click", () => {
            selectPersona(p);
        });

        personaList.appendChild(card);
    });
}

function showEmptyState() {
    chatBox.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">💬</div>

            <h3>Select a Companion</h3>

            <p>Choose someone to chat with from the sidebar.</p>
        </div>
    `;
}

function getConversation(persona) {
    if (!conversation[persona.id]) {
        conversation[persona.id] = [];
    }

    return conversation[persona.id];
}


function clearConversation() {
    // Agar koi persona select nahi hai
    if (!currentPersona) {
        return;
    }

    // Chat clear karne se pehle confirmation lo
    const confirmClear = confirm(
        `Are you sure you want to clear ${currentPersona.name}'s conversation?`
    );

    // Agar user cancel kare to kuch mat karo
    if (!confirmClear) {
        return;
    }

    // Sirf current persona ki conversation empty karo
    conversation[currentPersona.id] = [];

    // Chat screen ko clear karo
    renderHistory([]);

    // Input par focus karo
    input.focus();
}


function addMessage(content, role) {
    const message = document.createElement("div");

    message.classList.add("message");

    if (role === "user") {
        message.classList.add("user-message");
    } else {
        message.classList.add("bot-message");
    }

    message.textContent = content;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
    const indicator = document.createElement("div");

    indicator.classList.add("message", "bot-message", "typing-indicator");

    indicator.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    chatBox.appendChild(indicator);

    chatBox.scrollTop = chatBox.scrollHeight;

    return indicator;
}

async function sendMessage() {
    const message = input.value.trim();

    // Agar persona select nahi hai
    if (!currentPersona) {
        return;
    }

    // Agar input empty hai
    if (!message) {
        return;
    }

    // Current persona ki conversation lo
    const history = getConversation(currentPersona);

    // User ka message screen par show karo
    addMessage(message, "user");

    // Conversation history me save karo
    history.push({
        role: "user",
        content: message
    });

    // Input clear karo
    input.value = "";

    // Send button temporarily disable
    sendBtn.disabled = true;

    const typingIndicator = showTypingIndicator();

    try {
        // AI response lo
        const reply = await getAIResponse(
            currentPersona,
            history
        );

        // AI response screen par show karo
        addMessage(reply, "assistant");

        // AI response history me save karo
        history.push({
            role: "assistant",
            content: reply
        });

    } catch (error) {
        console.error(error);

        addMessage(
            "Something went wrong. Please try again.",
            "assistant"
        );

   } finally {
    typingIndicator.remove();

    sendBtn.disabled = false;
    input.focus();
  }
}

function renderHistory(hist) {
    chatBox.innerHTML = "";
    hist.forEach((m) => {
        if (m.role === "system") return;
        addMessage(m.content, m.role);
    });
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(persona, history) {
    // Apna Express backend ka route — server.js mein defined hai
    const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            system: persona.system,
            messages: history
        })
    });

    if (!response.ok) {
        throw new Error("API request failed");
    }

    const data = await response.json();

    return data.reply;
}

function toggleSidebar() {
    sidebar.classList.toggle("open");

    sidebarBackdrop.classList.toggle("show");
}

function closeSidebar() {
    sidebar.classList.remove("open");

    sidebarBackdrop.classList.remove("show");
}

function setActiveCard(personaId) {
    // Remove active class from all cards
    document.querySelectorAll(".persona-card").forEach((card) => {
        card.classList.remove("active");
    });

    // Add active class to the selected card
    const activeCard = document.getElementById(`card-${personaId}`);

    if (activeCard) {
        activeCard.classList.add("active");
    }
}

// App initialize karo — pehle ye missing tha isliye sidebar khaali dikh rahi thi
renderPersonasList();
showEmptyState();