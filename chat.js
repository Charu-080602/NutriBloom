// MOBILE NAV
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(navLinks.classList.contains("active")));
    });
}

// STANDALONE MESSAGE & VOICE CHAT
const CHAT_STORAGE_KEY = "nutribloom_standalone_chat_v1";

const chatMessagesEl = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const micBtn = document.getElementById("micBtn");
const voiceCallBtn = document.getElementById("voiceCallBtn");
const endCallBtn = document.getElementById("endCallBtn");
const callTimerEl = document.getElementById("callTimer");
const recordAudioBtn = document.getElementById("recordAudioBtn");
const autoSpeakToggle = document.getElementById("autoSpeakToggle");
const voiceLangSelect = document.getElementById("voiceLangSelect");
const clearChatBtn = document.getElementById("clearChatBtn");
const voiceStatusEl = document.getElementById("voiceStatus");

let recognition = null;
let isListening = false;
let isVoiceCallActive = false;
let callSeconds = 0;
let callInterval = null;

let mediaRecorder = null;
let audioChunks = [];
let isRecordingAudio = false;

function nowTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function loadMessages() {
    try {
        const saved = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY));
        if (Array.isArray(saved) && saved.length) return saved;
    } catch {
        // ignore storage errors
    }
    return [
        {
            id: "welcome-1",
            sender: "nutritionist",
            text: "Vanakkam! Type a message or tap the mic to start voice chat.",
            time: nowTime()
        }
    ];
}

function saveMessages(list) {
    try {
        localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(list.slice(-40)));
    } catch {
        // ignore quota errors
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function speakText(text) {
    if (!autoSpeakToggle?.checked || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = voiceLangSelect?.value || "en-IN";
    window.speechSynthesis.speak(utter);
}

function getReply(userText) {
    const t = userText.toLowerCase();
    if (t.includes("pre-workout") || t.includes("before workout")) {
        return "Before training, have easily digestible carbs like a banana, oats, or 1–2 idlis 30–60 minutes earlier.";
    }
    if (t.includes("post-workout") || t.includes("after workout")) {
        return "After training, combine protein and carbs—such as boiled eggs, paneer, curd, dal, or grilled chicken with rice or chapati.";
    }
    if (t.includes("protein")) {
        return "Spread protein across breakfast, lunch, snacks, and dinner so your daily intake stays consistent.";
    }
    return "Message received! You can also log your meals and portions in the Meal Tracker.";
}

function renderMessages() {
    const messages = loadMessages();
    if (!chatMessagesEl) return;

    chatMessagesEl.innerHTML = messages
        .map((m) => {
            const body = m.audioUrl
                ? `<audio controls src="${m.audioUrl}"></audio>`
                : `<p>${escapeHtml(m.text || "")}</p>`;

            const speakButton = m.sender === "nutritionist" && m.text
                ? `<button type="button" class="speak-btn" data-speak="${encodeURIComponent(m.text)}" title="Listen">🔊</button>`
                : "";

            return `
                <div class="msg ${m.sender}">
                    ${body}
                    <div class="msg-meta">
                        <span>${m.time || ""}</span>
                        ${speakButton}
                    </div>
                </div>`;
        })
        .join("");

    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function appendMessage(msg) {
    const list = loadMessages();
    list.push({ id: String(Date.now() + Math.random()), time: nowTime(), ...msg });
    saveMessages(list);
    renderMessages();
}

function sendUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;

    appendMessage({ sender: "user", text: clean });

    setTimeout(() => {
        const reply = getReply(clean);
        appendMessage({ sender: "nutritionist", text: reply });
        speakText(reply);
    }, 400);
}

const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;

function startSpeechRecognition(continuousMode = false) {
    if (!SpeechRecognitionCtor) {
        if (voiceStatusEl) {
            voiceStatusEl.textContent = "Speech recognition is not supported here. Use Record Voice Note.";
        }
        return;
    }
    if (recognition && isListening) return;

    recognition = new SpeechRecognitionCtor();
    recognition.lang = voiceLangSelect?.value || "en-IN";
    recognition.interimResults = false;
    recognition.continuous = continuousMode;

    recognition.onstart = () => {
        isListening = true;
        micBtn?.classList.add("listening");
        if (voiceStatusEl) voiceStatusEl.textContent = "Listening... speak now.";
    };

    recognition.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        const transcript = last?.[0]?.transcript?.trim() || "";
        if (!transcript) return;

        if (isVoiceCallActive) {
            sendUserMessage(transcript);
        } else if (chatInput) {
            chatInput.value = transcript;
            chatInput.focus();
        }
    };

    recognition.onerror = () => {
        if (voiceStatusEl) voiceStatusEl.textContent = "Mic error or permission denied.";
    };

    recognition.onend = () => {
        isListening = false;
        micBtn?.classList.remove("listening");
        if (isVoiceCallActive) {
            try {
                recognition.start();
            } catch {
                // ignore restart race
            }
        } else if (voiceStatusEl) {
            voiceStatusEl.textContent = "Voice ready.";
        }
    };

    recognition.start();
}

function stopSpeechRecognition() {
    if (recognition && isListening) recognition.stop();
    isListening = false;
    micBtn?.classList.remove("listening");
}

function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
}

function startVoiceCall() {
    isVoiceCallActive = true;
    callSeconds = 0;
    voiceCallBtn?.classList.add("listening");
    if (voiceCallBtn) voiceCallBtn.textContent = "🎙️ Voice Chat Active";
    endCallBtn?.classList.remove("hidden");
    callTimerEl?.classList.remove("hidden");
    if (callTimerEl) callTimerEl.textContent = "Voice session: 00:00";

    clearInterval(callInterval);
    callInterval = setInterval(() => {
        callSeconds += 1;
        if (callTimerEl) callTimerEl.textContent = `Voice session: ${formatTimer(callSeconds)}`;
    }, 1000);

    startSpeechRecognition(true);
}

function endVoiceCall() {
    isVoiceCallActive = false;
    clearInterval(callInterval);
    stopSpeechRecognition();
    window.speechSynthesis?.cancel();

    voiceCallBtn?.classList.remove("listening");
    if (voiceCallBtn) voiceCallBtn.textContent = "🎙️ Start Voice Chat";
    endCallBtn?.classList.add("hidden");
    callTimerEl?.classList.add("hidden");
    if (voiceStatusEl) voiceStatusEl.textContent = "Voice session ended.";
}

async function toggleAudioRecording() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        if (voiceStatusEl) voiceStatusEl.textContent = "Voice note recording is not supported here.";
        return;
    }

    if (!isRecordingAudio) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioChunks = [];
            mediaRecorder = new MediaRecorder(stream);

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) audioChunks.push(e.data);
            };

            mediaRecorder.onstop = () => {
                stream.getTracks().forEach((track) => track.stop());
                const blob = new Blob(audioChunks, { type: "audio/webm" });
                const reader = new FileReader();
                reader.onloadend = () => {
                    appendMessage({ sender: "user", audioUrl: String(reader.result || "") });
                    setTimeout(() => {
                        const reply = "Voice note received!";
                        appendMessage({ sender: "nutritionist", text: reply });
                        speakText(reply);
                    }, 400);
                };
                reader.readAsDataURL(blob);
            };

            mediaRecorder.start();
            isRecordingAudio = true;
            recordAudioBtn?.classList.add("recording");
            if (recordAudioBtn) recordAudioBtn.textContent = "⏹️ Stop & Send Note";
            if (voiceStatusEl) voiceStatusEl.textContent = "Recording voice note...";
        } catch {
            if (voiceStatusEl) voiceStatusEl.textContent = "Microphone permission was denied.";
        }
    } else {
        mediaRecorder?.stop();
        isRecordingAudio = false;
        recordAudioBtn?.classList.remove("recording");
        if (recordAudioBtn) recordAudioBtn.textContent = "⏺️ Record Voice Note";
        if (voiceStatusEl) voiceStatusEl.textContent = "Voice note sent.";
    }
}

chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!chatInput) return;
    sendUserMessage(chatInput.value);
    chatInput.value = "";
});

micBtn?.addEventListener("click", () => {
    if (isListening) stopSpeechRecognition();
    else startSpeechRecognition(false);
});

voiceCallBtn?.addEventListener("click", () => {
    if (isVoiceCallActive) endVoiceCall();
    else startVoiceCall();
});

endCallBtn?.addEventListener("click", endVoiceCall);
recordAudioBtn?.addEventListener("click", toggleAudioRecording);

document.getElementById("quickPrompts")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip?.dataset.text) return;
    sendUserMessage(chip.dataset.text);
});

chatMessagesEl?.addEventListener("click", (e) => {
    const btn = e.target.closest(".speak-btn");
    if (!btn?.dataset.speak) return;
    const text = decodeURIComponent(btn.dataset.speak);
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = voiceLangSelect?.value || "en-IN";
        window.speechSynthesis.speak(utter);
    }
});

clearChatBtn?.addEventListener("click", () => {
    localStorage.removeItem(CHAT_STORAGE_KEY);
    renderMessages();
});

renderMessages();
