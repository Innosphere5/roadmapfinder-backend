require('dotenv').config({ path: '../app/.env' });
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

async function listModels() {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`);
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

listModels();
