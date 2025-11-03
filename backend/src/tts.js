// import { ElevenLabsClient } from "@elevenlabs/client";
// import fs from "fs";

// const eleven = new ElevenLabsClient({ apiKey: process.env.ELEVENLABS_API_KEY });

// export async function generateSpeech(text, outputPath = "output.mp3") {
//     const voice = "Rachel"; // pick a voice from your ElevenLabs dashboard

//     const audioStream = await eleven.generate({
//         voice,
//         model_id: "eleven_multilingual_v2",
//         text,
//     });

//     const chunks = [];
//     for await (const chunk of audioStream) {
//         chunks.push(chunk);
//     }
//     fs.writeFileSync(outputPath, Buffer.concat(chunks));
//     return outputPath;
// }

import fs from "fs";
import { ElevenLabsClient } from "@elevenlabs/client";

// Initialize the ElevenLabs client with your API key
const eleven = new ElevenLabsClient({
    apiKey: process.env.ELEVENLABS_API_KEY,
});

// /**
//  * Generate speech from text using ElevenLabs
//  * @param {string} text - The text to convert into speech
//  * @param {string} outputPath - The path to save the generated audio
//  * @param {string} voice - (Optional) The voice name or ID to use
//  * @returns {Promise<string>} - The saved audio file path
//  */
export async function generateSpeech(
    text,
    outputPath = "output.mp3",
    voice = "Rachel"
) {
    try {
        console.log("🎤 Generating speech with ElevenLabs...");

        // Generate the audio stream
        const audioStream = await eleven.generate({
        voice, // You can also use a custom voice ID from your ElevenLabs dashboard
        model_id: "eleven_multilingual_v2", // Supports multiple languages
        text,
        voice_settings: {
            stability: 0.4, // 0.0 = expressive, 1.0 = stable
            similarity_boost: 0.8, // 0.0 = unique voice, 1.0 = close match to training
        },
        });

        // Collect streamed audio chunks and save to file
        const chunks = [];
        for await (const chunk of audioStream) {
        chunks.push(chunk);
        }

        fs.writeFileSync(outputPath, Buffer.concat(chunks));
        console.log(`✅ Speech saved to: ${outputPath}`);

        return outputPath;
    } catch (error) {
        console.error("❌ Error generating speech:", error.message);
        throw error;
    }
}
