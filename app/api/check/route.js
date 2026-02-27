import { buildSystemPrompt } from "../../../lib/system-prompt.js";

export async function POST(request) {
  // Verify the team password
  const { password, copyText, copyType, product, region } = await request.json();

  if (password !== process.env.TEAM_PASSWORD) {
    return Response.json({ error: "Invalid password" }, { status: 401 });
  }

  if (!copyText?.trim()) {
    return Response.json({ error: "No copy provided" }, { status: 400 });
  }

  const systemPrompt = buildSystemPrompt(region || "au");

  const userPrompt = `Review the following marketing copy for compliance issues. The copy is for The Motley Fool Australia.

**Copy type:** ${copyType || "Not specified"}
**Product:** ${product || "Not specified"}

--- BEGIN COPY ---
${copyText}
--- END COPY ---

Scan this copy thoroughly against all compliance rules and the required elements checklist. For each issue found, provide a Raising Response-informed rewrite that fixes the compliance problem while keeping or improving the copy's persuasive power.

Respond ONLY in JSON format with no preamble or backticks.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 8000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    const data = await response.json();

    if (data.error) {
      return Response.json(
        { error: data.error.message || "API request failed" },
        { status: 500 }
      );
    }

    // Extract text content and parse JSON
    const textBlocks = data.content?.filter((b) => b.type === "text") || [];
    const fullText = textBlocks.map((b) => b.text).join("\n");

    if (!fullText.trim()) {
      return Response.json(
        { error: "No response received from Claude. Please try again." },
        { status: 500 }
      );
    }

    const cleaned = fullText.replace(/```json|```/g, "");
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      return Response.json(
        { error: "Failed to parse compliance results. Please try again." },
        { status: 500 }
      );
    }

    const jsonStr = cleaned.substring(firstBrace, lastBrace + 1);
    const parsed = JSON.parse(jsonStr);

    return Response.json(parsed);
  } catch (err) {
    console.error("Compliance check error:", err);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
