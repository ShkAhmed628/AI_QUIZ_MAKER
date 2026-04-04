const API_KEY = import.meta.env.VITE_API_KEY;

export async function runChat(topic, difficulty = "medium", amount = 5) {
  const prompt = `
Generate ${amount} multiple choice quiz questions about "${topic}".

Rules:
- Each question must have 4 options
- Return ONLY JSON
- Format:

[
 {
   "question": "Question?",
   "choices": ["A", "B", "C", "D"],
   "correct": "A"
 }
]

Difficulty: ${difficulty}
`;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-v3.2",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    let text = data.choices[0].message.content;

    text = text.replace(/```json|```/g, "");

    return JSON.parse(text);

  } catch (error) {
    console.error(error);
    return [];
  }
}