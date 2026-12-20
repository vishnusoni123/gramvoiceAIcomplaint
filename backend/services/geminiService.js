const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});

async function analyzeComplaint(description) {

    const prompt = `
You are an AI Complaint Classification System.

Analyze the complaint below and return ONLY valid JSON.

Complaint:
${description}

Choose one department from:

- Water Department
- Electricity Department
- Road Department
- Health Department
- Sanitation Department
- General Administration

Priority Rules:

High:
- Water shortage
- Electricity outage
- Medical emergency
- Dangerous roads

Medium:
- Garbage
- Drainage
- Street lights
- Public facilities

Low:
- Suggestions
- Minor maintenance

Return ONLY:

{
  "department": "",
  "priority": ""
}
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    return response.text();

}

module.exports = analyzeComplaint;