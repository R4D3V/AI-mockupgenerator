
import { GoogleGenAI, Modality } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      if (!base64) {
        reject(new Error("Failed to convert file to Base64"));
        return;
      }
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};


export const generateImageEdit = async (
  logoFile: File,
  prompt: string,
  productImageFile?: File | null
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const logoBase64 = await fileToBase64(logoFile);

    const parts: ({ inlineData: { data: string; mimeType: string; }; } | { text: string; })[] = [];
    
    if (productImageFile) {
        const productBase64 = await fileToBase64(productImageFile);
        parts.push({
            inlineData: {
                data: productBase64,
                mimeType: productImageFile.type,
            },
        });
    }

    parts.push({
        inlineData: {
            data: logoBase64,
            mimeType: logoFile.type,
        },
    });

    parts.push({
        text: prompt,
    });


    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts,
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    if (!response.candidates || response.candidates.length === 0) {
        throw new Error("No candidates returned from API.");
    }

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

  throw new Error("No image generated in the response.");
};
