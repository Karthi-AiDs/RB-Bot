async function getBotReply(msg) {

    const response = await fetch("http://127.0.0.1:8000/api/chat/", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: msg
        })
    });

    const data = await response.json();

    if (data.reply) {
        return data.reply;
    }

    throw new Error("Invalid Response");
}



function addMessage(text, type) {

    const chat = document.getElementById("messages");
    const div = document.createElement("div");

    div.className = "message " + type;
    div.textContent = text;

    chat.appendChild(div);

    setTimeout(() => {
        chat.scrollTop = chat.scrollHeight;
    }, 50);
}


function showTyping() {

    const chat = document.getElementById("messages");
    const div = document.createElement("div");

    div.id = "typing";
    div.className = "message bot";
    div.textContent = "Bot is typing...";

    chat.appendChild(div);

    chat.scrollTop = chat.scrollHeight;
}


function removeTyping() {

    const typing = document.getElementById("typing");

    if (typing) typing.remove();
}


function getRuleReply(msg) {

    msg = msg.toLowerCase();

    if (msg.match(/hi|hello|hey|good morning|good evening|good afternoon/)) {
        return "Hello! 😊 How can I help you today?";
    }

    if (msg.match(/fee|fees|cost|payment|amount|price/)) {
        return "The semester fee is ₹45,000.";
    }

    if (msg.match(/course|branch|department|stream|program|degree/)) {
        return "We offer CSE, ECE, MECH, and CIVIL programs.";
    }

    if (msg.match(/admission|apply|join|enroll|registration/)) {
        return "Admissions are handled through the college office.";
    }

    if (msg.match(/hostel|room|stay|accommodation|mess/)) {
        return "Hostel facilities are available for students.";
    }

    if (msg.match(/bus|transport|travel|route|pickup/)) {
        return "College buses run on major routes.";
    }

    if (msg.match(/library|books|reading|study room/)) {
        return "Library timings: 8 AM to 8 PM.";
    }

    if (msg.match(/time|timing|hours|open|close/)) {
        return "Office timings are 9 AM to 5 PM.";
    }

    if (msg.match(/exam|test|assessment|internal|semester/)) {
        return "Exam schedules are shared on the portal.";
    }

    if (msg.match(/result|marks|grade|score|cgpa/)) {
        return "Results are published on the student portal.";
    }

    if (msg.match(/placement|job|internship|career|company/)) {
        return "Placement cell supports job and internship opportunities.";
    }

    if (msg.match(/contact|phone|number|call|office/)) {
        return "Office contact: 9876543210.";
    }

    if (msg.match(/scholarship|fee concession|financial aid|grant/)) {
        return "Scholarships are available for eligible students.";
    }

    if (msg.match(/sports|games|gym|fitness|playground/)) {
        return "Sports facilities include indoor and outdoor games.";
    }

    if (msg.match(/event|fest|culturals|program|seminar/)) {
        return "Technical and cultural events happen every semester.";
    }

    if (msg.match(/id card|identity|certificate|bonafide|tc/)) {
        return "ID cards and certificates are issued by admin office.";
    }

    if (msg.match(/attendance|present|absent|leave/)) {
        return "Minimum 75% attendance is required.";
    }

    if (msg.match(/wifi|internet|network/)) {
        return "Free WiFi is available on campus.";
    }

    if (msg.match(/canteen|food|snacks|lunch|breakfast/)) {
        return "Canteen serves hygienic food.";
    }

    if (msg.match(/complaint|problem|issue|grievance/)) {
        return "Complaints can be submitted online.";
    }

    if (msg.match(/help|support|guide|commands/)) {
        return `
You can ask about:
• Fees
• Courses
• Admission
• Hostel
• Transport
• Library
• Exams
• Results
• Placement
• Contact
• Scholarships
• Sports
• Events
• Attendance
• WiFi
• Canteen
        `;
    }

    if (msg.match(/bye|exit|quit|goodbye|see you/)) {
        return "Goodbye 👋 Have a great day!";
    }

    return "Sorry, I didn't understand. Type 'help' for options.";
}


async function send() {

    const input = document.getElementById("userInput");
    const msg = input.value.trim();

    if (msg === "") return;

    addMessage("You: " + msg, "user");

    input.value = "";

    showTyping();

    try {

        const reply = await getBotReply(msg);

        removeTyping();

        addMessage("Bot: " + reply, "bot");

    } catch (error) {

        console.error("AI Error:", error);

        removeTyping();

        const reply = getRuleReply(msg);

        addMessage("Bot: " + reply + " (Fallback)", "bot");
    }
}


function handleEnter(e) {

    if (e.key === "Enter") {
        send();
    }
}


window.onload = function () {

    addMessage("Bot: Hello! I'm your AI assistant. Type 'help' 😊", "bot");
};
