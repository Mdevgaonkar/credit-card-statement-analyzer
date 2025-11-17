
// Fix: Import GoogleGenAI and Type for Gemini API integration.
import { GoogleGenAI, Type } from '@google/genai';
import type { AnalysisResult } from '../types';
// Fix: Import charge categories to provide context to the AI model.
import { CHARGE_CATEGORIES } from '../constants';

// Since pdf.js is loaded from a CDN, we need to declare its global variable for TypeScript
declare const pdfjsLib: any;

interface TextItem {
  str: string;
  transform: number[];
  width: number;
  height: number;
  dir: string;
  fontName: string;
}

export const analyzePdf = async (file: File, password?: string, mode: 'fast' | 'deep' = 'fast'): Promise<AnalysisResult> => {
  const arrayBuffer = await file.arrayBuffer();
  
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer, password });
  
  try {
    const pdf = await loadingTask.promise;
    let fullText = '';
    
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      fullText += `--- Page ${pageNum} ---\n`;

      if (!textContent.items || textContent.items.length === 0) {
        fullText += `(No text content found on this page)\n\n`;
        continue;
      }

      // Sort items by their vertical position (top to bottom), then horizontal (left to right)
      const items = textContent.items.sort((a: TextItem, b: TextItem) => {
        if (a.transform[5] < b.transform[5]) return 1;
        if (a.transform[5] > b.transform[5]) return -1;
        return a.transform[4] - b.transform[4];
      });

      let lines: string[] = [];
      if (items.length > 0) {
          let currentLine: string[] = [items[0].str.trim()];
          let lastY = items[0].transform[5];

          for (let i = 1; i < items.length; i++) {
            const item = items[i];
            const y = item.transform[5];
            
            // A new line is detected if the vertical position changes significantly.
            if (Math.abs(y - lastY) > (item.height * 0.5)) {
              if (currentLine.length > 0) {
                lines.push(currentLine.join(' '));
              }
              currentLine = [item.str.trim()];
            } else {
              currentLine.push(item.str.trim());
            }
            lastY = y;
          }
          if (currentLine.length > 0) {
            lines.push(currentLine.join(' '));
          }
      }
      
      fullText += lines.join('\n') + '\n\n';
    }
    
    if (!fullText.trim()) {
        throw new Error("Could not extract any text from the PDF. The file might be image-based or corrupted.");
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const categoriesText = Object.entries(CHARGE_CATEGORIES)
      .map(([category, keywords]) => `- ${category}: ${keywords.join(', ')}`)
      .join('\n');

    const prompt = `
Analyze the following credit card statement text. Your goal is to extract key financial data, identify all non-expense charges, categorize user spending, and provide summaries for visualization.

Here are the categories to use for non-expense charges:
${categoriesText}

Here are some example categories for user spending:
- E-commerce & Shopping
- Food & Dining
- Travel & Transportation
- Groceries
- Bills & Utilities
- Health & Wellness
- Entertainment
- Other

Follow these steps:
1.  **Identify Total Statement Amount**: Find the total amount due for this billing cycle.
2.  **Identify and List All Non-Expense Charges**: Find every transaction that matches the non-expense charge categories provided. List them individually.
3.  **Calculate Total Fees**: Sum up the amounts of all identified non-expense charges.
4.  **List and Categorize User Spends**: For all other debit transactions (user-initiated spends), list them individually and categorize them using the example user spending categories.
5.  **Summarize Spending by Category**: Aggregate the total amount for each user spending category from the list created in the previous step. This will be used for a pie chart. Only include categories with spending.
6.  **Summarize Spending by Month**: Aggregate the total user spending amount for each month found in the statement. Format the month as 'MMM YY' (e.g., 'Jan 24'). This will be used for a bar chart.

Return the result as a single JSON object that adheres to the provided schema. Ensure all amounts are numbers, without any currency symbols or commas.

Statement Text:
---
${fullText}
---
`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        totalStatementAmount: {
          type: Type.NUMBER,
          description: "The total amount due on the statement. Should be 0 if not found."
        },
        totalFeesAndCharges: {
          type: Type.NUMBER,
          description: "The sum of all fees and charges identified. Should be 0 if no charges are found."
        },
        charges: {
          type: Type.ARRAY,
          description: "A list of all individual fees and charges found in the statement. Should be an empty array if none are found.",
          items: {
            type: Type.OBJECT,
            properties: {
              date: {
                type: Type.STRING,
                description: "The date of the charge, in DD-MMM-YYYY format. Use 'N/A' if not found."
              },
              description: {
                type: Type.STRING,
                description: "The description of the charge."
              },
              category: {
                type: Type.STRING,
                description: "The category of the charge. Use one of the provided categories or a new descriptive one."
              },
              amount: {
                type: Type.NUMBER,
                description: "The amount of the charge."
              },
            },
            required: ["date", "description", "category", "amount"]
          }
        },
        userSpends: {
            type: Type.ARRAY,
            description: "A list of all individual user spends (debit transactions that are not fees). Should be an empty array if none are found.",
            items: {
                type: Type.OBJECT,
                properties: {
                    date: { type: Type.STRING, description: "The date of the spend, in DD-MMM-YYYY format." },
                    description: { type: Type.STRING, description: "The description of the spend." },
                    category: { type: Type.STRING, description: "The assigned category for the spend (e.g., 'Food & Dining')." },
                    amount: { type: Type.NUMBER, description: "The amount of the spend." }
                },
                required: ["date", "description", "category", "amount"]
            }
        },
        spendingByCategory: {
          type: Type.ARRAY,
          description: "A summary of user spending (excluding fees and charges), grouped by category. This is for the pie chart.",
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The spending category name (e.g., 'E-commerce & Shopping', 'Food & Dining')." },
              value: { type: Type.NUMBER, description: "The total amount spent in this category." }
            },
            required: ["name", "value"]
          }
        },
        monthlySpending: {
          type: Type.ARRAY,
          description: "A summary of total user spending (excluding fees and charges), grouped by month. This is for the bar chart.",
          items: {
            type: Type.OBJECT,
            properties: {
              month: { type: Type.STRING, description: "The month of the spending, formatted as 'MMM YY' (e.g., 'Jan 24')." },
              amount: { type: Type.NUMBER, description: "The total amount spent in this month." }
            },
            required: ["month", "amount"]
          }
        }
      },
      required: ["totalStatementAmount", "totalFeesAndCharges", "charges", "userSpends", "spendingByCategory", "monthlySpending"]
    };

    // Fix: Use the recommended 'gemini-flash-lite-latest' model for fast analysis.
    const modelName = mode === 'deep' ? 'gemini-2.5-pro' : 'gemini-flash-lite-latest';
    const config: any = {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    };

    if (mode === 'deep') {
      config.thinkingConfig = { thinkingBudget: 32768 };
    }

    const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: config,
    });

    const resultJson = JSON.parse(response.text);

    return {
        ...resultJson,
        extractedText: fullText,
    };
    
  } catch (error: any) {
    if (error.name === 'PasswordException' || (error.message && error.message.toLowerCase().includes('password'))) {
      throw new Error('Incorrect password. Please try again.');
    }
    console.error('PDF Analysis Error:', error);
    throw new Error('Failed to process the PDF file. It might be corrupted or the AI analysis failed.');
  }
};
