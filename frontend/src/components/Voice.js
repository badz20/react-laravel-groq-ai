import React, { useState, useRef } from "react";
import { voiceChatbot } from "../api/aibotService";

const VoiceChat = () => {
  const [messages, setMessages] = useState([]);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const chatBoxRef = useRef(null);

  const handleRecord = async () => {
    if (!recording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunksRef.current.push(e.data);
        };

        mediaRecorder.onstop = async () => {
          const mimeType = "audio/wav"; // or "audio/webm" depending on browser
          const blob = new Blob(audioChunksRef.current, { type: mimeType });
          const formData = new FormData();
          formData.append("file", blob, "recording.wav"); // name must match type

          try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

            const response = await voiceChatbot(formData, csrfToken); // send token

            const transcript = response.data.transcript;
            setMessages((prev) => [...prev, { transcript }]);
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
          } catch (err) {
            console.error("Error converting speech:", err);
          }
        };

        mediaRecorder.start();
        setRecording(true);
      } catch (err) {
        console.error("Error accessing microphone:", err);
      }
    } else {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <div>
      <h2>🎤 Speak and Convert</h2>

      <div
        ref={chatBoxRef}
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "15px",
          width: "400px",
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            style={{
              background: "#f1f1f1",
              margin: "5px 0",
              padding: "8px",
              borderRadius: "6px",
            }}
          >
            {m.transcript}
          </div>
        ))}
      </div>

      <button
        onClick={handleRecord}
        style={{
          padding: "10px 20px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: recording ? "#dc3545" : "#007bff",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        {recording ? "Stop Recording" : "Start Recording"}
      </button>
    </div>
  );
};

export default VoiceChat;
