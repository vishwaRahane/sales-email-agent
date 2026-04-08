import { generateEmailImprovements } from "./services/gemini.service.js";
import { generateEmailPrompt } from "./services/prompt.service.js";
import { calculateCost } from "./utils/cost.util.js";

const run = async () => {
  const emailDraft = process.argv.slice(2).join(" ");

  if (!emailDraft || emailDraft.trim().length === 0) {
    console.error("Usage: node src/cli.js \"your sales email text\"");
    process.exit(1);
  }

  try {
    const prompt = generateEmailPrompt(emailDraft);
    console.log("prompt----->",prompt);
    const result = await generateEmailImprovements(prompt);
    
    const cost = calculateCost(
      result.usage.promptTokens,
      result.usage.completionTokens
    );

    console.log("FORMAL\n------------------------\n" + result.versions.formal + "\n");
    console.log("CONSULTATIVE\n------------------------\n" + result.versions.consultative + "\n");
    console.log("URGENT\n------------------------\n" + result.versions.urgent + "\n");
    
    console.log("TOKENS\n------------------------");
    console.log("prompt tokens:", result.usage.promptTokens);
    console.log("completion tokens:", result.usage.completionTokens);
    console.log("total tokens:", result.usage.totalTokens, "\n");
    
    console.log("COST\n------------------------");
    console.log("input cost:", cost.inputCost);
    console.log("output cost:", cost.outputCost);
    console.log("total cost:", cost.totalCost);

  } catch (error) {
    console.error("Error executing CLI:", error.message);
    process.exit(1);
  }
};

run();
