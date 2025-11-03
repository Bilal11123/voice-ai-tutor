import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import { startVoiceSession } from "./src/session.js";

const app = express();
const upload = multer({ dest: "uploads/" });
app.use(cors());

app.post("/api/voice", upload.single("audio"), async (req, res) => {
    try {
        const audioPath = req.file.path;
        const resultAudio = await startVoiceSession(audioPath);
        const audioBuffer = fs.readFileSync(resultAudio);
        res.set("Content-Type", "audio/mpeg");
        res.send(audioBuffer);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error processing audio");
    }
});

app.listen(5000, () => console.log("🚀 Voice API running on http://localhost:5000"));
