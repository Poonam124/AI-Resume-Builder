const API_KEY = import.meta.env.VITE_GOOGLE_AI_API_KEY;

export async function fetchFromGemini(message) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: message }] }],
        }),
      }
    );

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    // 🧹 Clean Gemini’s Markdown-style code fences
    const cleanedText = rawText.replace(/```json|```/gi, '').trim();

    // 🧠 Try parsing the cleaned output
    let parsedJSON;
    try {
      parsedJSON = JSON.parse(cleanedText);
      console.log( JSON.stringify(parsedJSON, null, 2));
    } catch (err) {
      console.error("❌ JSON parse error:", err);
      console.log("🪶 Raw Gemini output:\n", rawText);
      parsedJSON = { error: "Invalid JSON response from Gemini", raw: rawText };
    }

    return parsedJSON;
  } catch (err) {
    console.error("🚨 Error fetching from Gemini:", err);
    return { error: "Failed to fetch from Gemini" };
  }
}