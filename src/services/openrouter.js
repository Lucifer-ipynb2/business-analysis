import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const analyzeBusiness = async (businessInfo) => {
  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert business analyst. Generate SWOT analysis, risks, opportunities and growth strategy."
        },
        {
          role: "user",
          content: businessInfo
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
};