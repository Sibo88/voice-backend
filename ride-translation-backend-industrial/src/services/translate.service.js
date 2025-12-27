const fetch = require("node-fetch");

const API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY;

async function translateText(text, sourceLang, targetLang) {
  const url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      q: text,
      source: sourceLang,
      target: targetLang,
      format: "text"
    })
  });

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message);
  }

  return data.data.translations[0].translatedText;
}

module.exports = translateText;

