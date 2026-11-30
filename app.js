const $ = (id) => document.getElementById(id);
const language = $("language");
const question = $("question");
const answerText = $("answerText");
const micBtn = $("micBtn");
const micStatus = $("micStatus");
const speakBtn = $("speakBtn");

const knowledge = [
  {keys:["library","लाइब्रेरी","पुस्तकालय"], en:"Please check your college notice board or official website for the current library timings. This demo does not contain verified campus hours.", hi:"लाइब्रेरी के सही समय के लिए अपने कॉलेज का नोटिस बोर्ड या आधिकारिक वेबसाइट देखें। इस डेमो में सत्यापित समय उपलब्ध नहीं है।"},
  {keys:["exam"," परीक्षा","exam cell","परीक्षा"], en:"For exam dates, admit cards and results, contact your college examination cell and check official notices.", hi:"परीक्षा की तारीख, एडमिट कार्ड और परिणाम के लिए अपने कॉलेज के परीक्षा विभाग से संपर्क करें और आधिकारिक नोटिस देखें।"},
  {keys:["admission","fee","fees","प्रवेश","फीस"], en:"For admission and fee details, use the official college admission office or website. Always verify deadlines and payment details there.", hi:"प्रवेश और फीस की जानकारी के लिए कॉलेज के आधिकारिक प्रवेश कार्यालय या वेबसाइट से पुष्टि करें।"},
  {keys:["event","fest","कार्यक्रम","इवेंट"], en:"Follow your college's official student groups and notice board for event announcements and registration links.", hi:"कार्यक्रमों और रजिस्ट्रेशन की जानकारी के लिए कॉलेज के आधिकारिक छात्र समूह और नोटिस बोर्ड देखें।"},
  {keys:["placement","internship","नौकरी","प्लेसमेंट"], en:"For placement and internship updates, contact your training and placement cell and check verified announcements.", hi:"प्लेसमेंट और इंटर्नशिप अपडेट के लिए ट्रेनिंग एवं प्लेसमेंट सेल से संपर्क करें।"},
  {keys:["hello","hi","नमस्ते","हेलो"], en:"Hello! I am CampusVoice AI. Ask me about exams, admissions, fees, events or campus facilities.", hi:"नमस्ते! मैं CampusVoice AI हूँ। मुझसे परीक्षा, प्रवेश, फीस, कार्यक्रम या कैंपस सुविधाओं के बारे में पूछें।"}
];
let lastAnswer = answerText.textContent;

function respond(q) {
  const text = q.trim().toLowerCase();
  if (!text) { answerText.textContent = language.value === "hi-IN" ? "कृपया पहले अपना सवाल लिखें या बोलें।" : "Please type or say a question first."; return; }
  const match = knowledge.find(item => item.keys.some(k => text.includes(k)));
  const lang = language.value;
  lastAnswer = match ? (lang === "hi-IN" ? match.hi : match.en) :
    (lang === "hi-IN" ? "इस डेमो में इस सवाल का जवाब उपलब्ध नहीं है। कृपया कॉलेज की आधिकारिक वेबसाइट या संबंधित विभाग से पुष्टि करें।" : "I don't have a verified answer for that in this demo. Please check your college's official website or contact the relevant department.");
  answerText.textContent = lastAnswer;
  speakBtn.disabled = false;
}
$("askBtn").addEventListener("click", () => respond(question.value));
question.addEventListener("keydown", e => { if(e.key === "Enter") respond(question.value); });
document.querySelectorAll(".suggestion").forEach(b => b.addEventListener("click", () => { question.value=b.dataset.q; respond(question.value); }));
speakBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) { micStatus.textContent = "Speech playback is not supported in this browser."; return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lastAnswer);
  utterance.lang = language.value;
  window.speechSynthesis.speak(utterance);
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  micBtn.addEventListener("click", () => { micStatus.textContent = "Voice recognition is not supported here. Please use the text box or open in Chrome."; });
} else {
  const recognition = new SpeechRecognition();
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  micBtn.addEventListener("click", () => {
    recognition.lang = language.value;
    try { recognition.start(); micBtn.classList.add("listening"); micStatus.textContent = "Listening… Speak now."; }
    catch(e) { micStatus.textContent = "Microphone is busy. Please try again."; }
  });
  recognition.onresult = e => { question.value = e.results[0][0].transcript; respond(question.value); micStatus.textContent = "Question received."; };
  recognition.onerror = e => { micStatus.textContent = "Voice input issue (" + e.error + "). You can type your question instead."; };
  recognition.onend = () => micBtn.classList.remove("listening");
}
language.addEventListener("change", () => { micStatus.textContent = language.value === "hi-IN" ? "माइक दबाएँ और अपना सवाल पूछें" : "Tap the microphone and ask a question"; });
