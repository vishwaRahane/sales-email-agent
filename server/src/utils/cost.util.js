/**
 * Calculate cost for Gemini inference
 * Pricing based on gemini-1.5-flash:
 * input cost per 1000 tokens = 0.00035
 * output cost per 1000 tokens = 0.00105
 */

export const calculateCost = (promptTokens, completionTokens) => {
  const inputCost = (promptTokens / 1000) * 0.00035;
  const outputCost = (completionTokens / 1000) * 0.00105;
  const totalCost = inputCost + outputCost;

  return {
    inputCost: Number(inputCost.toFixed(6)),
    outputCost: Number(outputCost.toFixed(6)),
    totalCost: Number(totalCost.toFixed(6))
  };
};
