import { generateEmailImprovements } from "../services/gemini.service.js";
import { generateEmailPrompt } from "../services/prompt.service.js";
import { calculateCost } from "../utils/cost.util.js";

export const improveEmailController = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || email.trim().length === 0) {
      return res.status(400).json({ error: "Email draft content is required." });
    }

    const prompt = generateEmailPrompt(email);
    const result = await generateEmailImprovements(prompt);

    const cost = calculateCost(
      result.usage.promptTokens,
      result.usage.completionTokens
    );

    return res.status(200).json({
      versions: result.versions,
      usage: result.usage,
      cost: cost
    });
  } catch (error) {
    console.error("Error in improveEmailController:", error);
    return res.status(500).json({ 
      error: error.message || "Failed to process the email improvement request." 
    });
  }
};
