# CampusVoice AI

**Your campus. Your language. Your voice.**

A small, voice-first bilingual campus FAQ prototype for the SCALER × Flow build challenge.

## Features
- Hindi and English response modes
- Browser speech recognition (where supported)
- Text input fallback
- Spoken answers using browser text-to-speech
- Sample FAQ categories: library, exams, admissions/fees, events, placements
- Responsive mobile-friendly UI
- No paid API key or backend required

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension if you use VS Code.
4. Right-click `index.html` → **Open with Live Server**.
5. Allow microphone permission when the browser asks.
6. Use Chrome for the best chance of speech recognition support.

You can also open `index.html` directly, but microphone recognition generally works best on localhost or HTTPS.

## Run with Docker
From this folder, run:

```bash
docker build -t campusvoice-ai .
docker run --rm -p 8080:80 campusvoice-ai
```

Then open `http://localhost:8080`.

## Important demo limitation
This is a prototype with sample routing and safe placeholder answers, not a live college database or generative AI service. Replace all sample responses with verified institution-specific information before real deployment. Browser speech recognition availability and language quality vary by browser/device.

## Suggested 3-minute demo
1. Introduce the student information-access problem (20 sec).
2. Ask “When are the library hours?” in English (35 sec).
3. Switch to Hindi and ask “परीक्षा की जानकारी कहाँ मिलेगी?” (35 sec).
4. Demonstrate typed question fallback and spoken response (35 sec).
5. Explain how a college could add verified FAQs and departments (35 sec).
6. Close with impact and next steps (20 sec).

## Team
- Shivanshu Singh
- Add other actual team members only if they are part of the submission.

## License
MIT
