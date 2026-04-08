export const generateEmailPrompt = (customEmail) => {
  return `You are an expert B2B SaaS sales copywriter.

Improve the following sales email in 3 styles:

1. Formal
2. Consultative
3. Urgent

Rules:
- professional tone
- concise
- persuasive
- avoid spam language
- maximum 120 words per version
- improve clarity
- improve call-to-action

Return ONLY valid JSON:

{
 "formal": "...",
 "consultative": "...",
 "urgent": "..."
}

EMAIL:
"""
${customEmail}
"""`;
};
