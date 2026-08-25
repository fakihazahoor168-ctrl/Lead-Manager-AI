const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateReply(lead) {
const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' });

  const prompt = `Write a short, friendly follow-up email to a sales lead named ${lead.firstname}. They haven't been contacted since ${lead.lastModified}. Keep it under 80 words, warm but professional, and end with a soft call to action to book a quick call.`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}

module.exports = { generateReply };