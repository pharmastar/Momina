import { GoogleGenAI, Type } from "@google/genai";
import type { DrugProfileData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    introduction: { type: Type.STRING, description: 'A brief overview of the drug.' },
    mechanismOfAction: { type: Type.STRING, description: 'An illustrated, step-by-step explanation of how the drug works, using arrows (->) to show the flow of action. Each step should be a concise phrase.' },
    therapeuticUses: {
        type: Type.OBJECT,
        properties: {
            fdaApproved: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of FDA approved uses.' },
            global: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of common uses worldwide.' },
            offLabel: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of common off-label uses.' }
        },
        required: ['fdaApproved', 'global', 'offLabel']
    },
    adverseDrugReactions: {
        type: Type.OBJECT,
        properties: {
            common: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of common side effects.' },
            severe: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of severe side effects.' },
            rare: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of rare side effects.' }
        },
        required: ['common', 'severe', 'rare']
    },
    blackBoxWarning: { type: Type.STRING, description: 'The FDA black box warning for the drug, if any. If none, this should be an empty string.' },
    drugDrugInteractions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of significant drug-drug interactions.' },
    drugFoodInteractions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of significant drug-food interactions.' },
    drugHerbalInteractions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of significant drug-herbal interactions.' },
    routesOfAdministration: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of how the drug is administered.' },
    pharmacokinetics: {
        type: Type.OBJECT,
        properties: {
            absorption: { type: Type.STRING, description: 'A bullet point on absorption.' },
            distribution: { type: Type.STRING, description: 'A bullet point on distribution.' },
            metabolism: { type: Type.STRING, description: 'A bullet point on metabolism.' },
            excretion: { type: Type.STRING, description: 'A bullet point on excretion.' }
        },
        required: ['absorption', 'distribution', 'metabolism', 'excretion']
    },
    pharmacodynamics: { type: Type.STRING, description: 'A brief description of its mechanism of action.' },
    contraindications: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of conditions where the drug should not be used.' },
    commonPakistaniBrands: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          brandName: { type: Type.STRING },
          companyName: { type: Type.STRING }
        },
        required: ['brandName', 'companyName']
      },
      description: 'An array of objects, each with brandName and companyName.'
    },
    adultDose: { type: Type.STRING, description: 'A string describing the typical adult dosage.' },
    pediatricDose: { type: Type.STRING, description: 'A string describing the typical pediatric dosage, often per kg. Include calculation guidance if possible.' },
    clinicalCases: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                case: { type: Type.STRING, description: 'A brief, relevant clinical case.' },
                solution: { type: Type.STRING, description: 'The solution or outcome for the case.' }
            },
            required: ['case', 'solution']
        },
        description: 'An array of objects, each with a clinical case and its solution.'
    },
    referenceList: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of full, clickable URLs to authentic medical sources.' }
  },
  required: [
    'introduction', 'mechanismOfAction', 'therapeuticUses', 'adverseDrugReactions', 'drugDrugInteractions', 'drugFoodInteractions',
    'drugHerbalInteractions', 'routesOfAdministration', 'pharmacokinetics', 'pharmacodynamics', 'contraindications',
    'commonPakistaniBrands', 'adultDose', 'pediatricDose', 'clinicalCases', 'referenceList'
  ]
};

export const getDrugProfile = async (drugName: string): Promise<DrugProfileData> => {
  const prompt = `Provide a complete drug profile for "${drugName}". The information must be medically accurate, reader-friendly, and updated according to 2025 pharmacology guidelines. The output must be in JSON format. The profile must include all the fields specified in the schema. For 'mechanismOfAction', use arrows '->' to show the sequence of actions. For 'therapeuticUses', categorize into fdaApproved, global, and offLabel uses. For 'adverseDrugReactions', categorize into common, severe, and rare. For 'pharmacokinetics', provide distinct bullet points for absorption, distribution, metabolism, and excretion. For 'clinicalCases', provide both the case scenario and its solution. For 'referenceList', provide full, clickable URLs.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text.trim();
    const drugProfile: DrugProfileData = JSON.parse(jsonText);
    return drugProfile;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    throw new Error("Failed to generate drug profile from Gemini API.");
  }
};