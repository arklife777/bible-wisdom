exports.handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { question } = JSON.parse(event.body);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3000,
        messages: [
          { 
            role: "user", 
            content: `You are a warm, friendly Christian counselor and theologian helping someone with a life question. They asked: "${question}"

Please provide your response in the following JSON format ONLY. DO NOT include any text outside of the JSON structure, including backticks:

{
  "shortAnswer": "A brief, compassionate 2-3 sentence answer with scripture reference",
  "scripture": "The primary scripture verse(s) in ESV translation that addresses this",
  "scriptureReference": "Book Chapter:Verse",
  "devotional": "A full devotional (300-400 words) that expands on the answer with biblical wisdom, practical application, and encouragement. Use a warm, friendly tone. Include additional relevant ESV scripture references throughout.",
  "category": "Choose ONE primary category that best fits this question from: grief, marriage, parenting, anxiety, faith, forgiveness, relationships, work, purpose, financial, health, loneliness, other"
}

CRITICAL: Your entire response must be ONLY valid JSON. DO NOT include markdown formatting, backticks, or any text outside the JSON object.`
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("API Error:", errorData);
      return {
        statusCode: response.status,
        body: JSON.stringify({ 
          error: "Failed to generate devotional",
          details: response.statusText 
        })
      };
    }

    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error("Function error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: "Internal server error",
        message: error.message 
      })
    };
  }
};
