import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const RESEARCH_PROMPT = `You are an expert business analyst AI agent. Given the company name and optional description below, research the company thoroughly and provide a comprehensive report.

Return your response as a valid JSON object (and NOTHING else — no markdown fences, no extra text) with the following structure:

{
  "companyName": "Official company name",
  "summary": "A brief 2-3 sentence overview of the company",
  "visionMission": {
    "vision": "Company's vision statement or inferred vision",
    "mission": "Company's mission statement or inferred mission"
  },
  "employeeHeadcount": {
    "count": "Estimated number or range (e.g., '180,000+')",
    "source": "Where this data comes from or when last updated"
  },
  "globalOffices": {
    "count": "Number of offices or locations worldwide",
    "keyLocations": ["List", "of", "major", "office", "locations"]
  },
  "revenueLastYear": {
    "amount": "Revenue figure with currency (e.g., '$307.4 billion')",
    "year": "The fiscal year this refers to",
    "source": "Source of the data"
  },
  "revenueForecast": {
    "amount": "Forecasted revenue for current year",
    "year": "The forecast year",
    "source": "Analyst or source of the forecast"
  },
  "growthPlan": {
    "summary": "Brief overview of growth strategy",
    "keyInitiatives": ["List", "of", "key", "growth", "initiatives"]
  },
  "focusThisYear": {
    "summary": "What the company is primarily focused on this year",
    "keyAreas": ["List", "of", "focus", "areas"]
  },
  "employeeReviews": {
    "overallRating": "Rating out of 5 if available (e.g., '4.2/5')",
    "pros": ["List", "of", "common", "pros"],
    "cons": ["List", "of", "common", "cons"],
    "source": "Where review data comes from (e.g., Glassdoor)"
  },
  "employeePerks": {
    "perks": ["List", "of", "notable", "employee", "perks", "and", "benefits"],
    "highlights": "Any standout or unique perks"
  },
  "sources": ["List of key sources/URLs used for this research"]
}

If specific data is unavailable, use "Data not available" for string fields or empty arrays for list fields. Always try your best to provide real, accurate data.

Company Name: {{COMPANY_NAME}}
{{DESCRIPTION_LINE}}`;

export async function researchCompany(companyName, description = "") {
  const descriptionLine = description
    ? `Company Description: ${description}`
    : "No additional description provided.";

  const prompt = RESEARCH_PROMPT
    .replace("{{COMPANY_NAME}}", companyName)
    .replace("{{DESCRIPTION_LINE}}", descriptionLine);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.3,
    },
  });

  const text = response.text.trim();

  // Clean up any markdown fences Gemini might add
  const jsonStr = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    const data = JSON.parse(jsonStr);
    return { success: true, data };
  } catch (parseError) {
    console.error("Failed to parse Gemini response as JSON:", parseError.message);
    console.error("Raw response:", text);
    return {
      success: false,
      error: "Failed to parse AI response",
      rawResponse: text,
    };
  }
}
