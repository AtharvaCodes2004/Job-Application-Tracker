import client from "../config/openAI.js";

const analyzeResume = async (resumeText) => {
  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: `Review this resume and give improvement suggestions:\n\n${resumeText}`,
      },
    ],
  });

  return response.choices?.[0]?.message?.content ?? "";
};

export default analyzeResume