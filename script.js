const wakeBtn = document.getElementById('wake-btn');
const statusText = document.getElementById('status');
const avatar = document.getElementById('avatar');
const transcriptDisplay = document.getElementById('transcript');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false; 
recognition.lang = 'en-US';

let isAppRunning = false;

wakeBtn.addEventListener('click', () => {
    isAppRunning = true;
    wakeBtn.classList.add('hidden'); 
    startListening();
});

function startListening() {
    if (!isAppRunning) return;
    try { recognition.start(); } catch (e) {}
}

recognition.onstart = () => {
    statusText.textContent = "Listening...";
    avatar.textContent = "🐱";
};

recognition.onresult = (event) => {
    const speechResult = event.results[0][0].transcript;
    transcriptDisplay.textContent = `You: "${speechResult}"`;
    recognition.stop(); 
    speakLikeTom(speechResult);
};

recognition.onend = () => {
    if (statusText.textContent !== "Tom is talking...") startListening(); 
};

function speakLikeTom(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 2.0; 
    utterance.rate = 1.4;  

    utterance.onstart = () => {
        statusText.textContent = "Tom is talking...";
        avatar.textContent = "🙀"; 
    };
    
    utterance.onend = () => {
        transcriptDisplay.textContent = ""; 
        startListening();
    };

    window.speechSynthesis.speak(utterance);
}