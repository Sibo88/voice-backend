const fetch = require("node-fetch");
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function speechToText(audioBase64, languageCode) {
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.0-flash:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Transcribe this ${languageCode} audio to text. Return only the text.`
          },
          {
            inline_data: {
              mime_type: "audio/webm", // ✅ FIX
              data: audioBase64
            }
          }
        ]
      }
    ]
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const data = await response.json();

  if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
    console.error("Gemini error:", data);
    throw new Error("Speech recognition failed");
  }

  return data.candidates[0].content.parts[0].text.trim();
}

module.exports = speechToText;
