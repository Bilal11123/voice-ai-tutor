import { transcribeAudio } from "./whisper.js";
import { getTutorReply } from "./tutor.js";
import { generateSpeech } from "./tts.js";

export async function startVoiceSession(audioInput) {
    console.log("🎤 Listening...");
    const userText = await transcribeAudio(audioInput);
    console.log("User said:", userText);

    const tutorReply = await getTutorReply(userText);
    console.log("Tutor says:", tutorReply);

    const audioPath = await generateSpeech(tutorReply);
    console.log("Audio generated:", audioPath);
}
