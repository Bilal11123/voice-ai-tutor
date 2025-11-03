import { useState, useRef } from "react";
import axios from "axios";

export default function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [responseAudio, setResponseAudio] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.start();
    setIsRecording(true);
    chunks.current = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.current.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(chunks.current, { type: "audio/wav" });
      const file = new File([blob], "input.wav", { type: "audio/wav" });

      const formData = new FormData();
      formData.append("audio", file);

      const res = await axios.post("http://localhost:5000/api/voice", formData, {
        responseType: "arraybuffer",
      });

      const audioBlob = new Blob([res.data], { type: "audio/mpeg" });
      const audioUrl = URL.createObjectURL(audioBlob);
      setResponseAudio(audioUrl);
    };
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🎓 Voice AI Tutor</h1>
      <div className="flex gap-4">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl text-lg"
          >
            🎙 Start Talking
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl text-lg"
          >
            ⏹ Stop
          </button>
        )}
      </div>

      {responseAudio && (
        <div className="mt-8">
          <h2 className="text-xl mb-2">Tutor’s Reply:</h2>
          <audio src={responseAudio} controls autoPlay />
        </div>
      )}
    </div>
  );
}
