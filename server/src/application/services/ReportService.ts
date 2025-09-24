import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  SummarizeExpensesInput,
  SummarizeExpensesOutput,
} from "../../domain/entities/Expense";

export class ReportService {
  private model;

  constructor(apiKey: string) {
    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  }

  async summarizeExpenses(
    input: SummarizeExpensesInput
  ): Promise<SummarizeExpensesOutput> {
    const expensesText = input.expenses
      .map(
        (exp) =>
          `- Category: ${exp.category}, Cost: ${exp.cost}${
            exp.quantity ? `, Quantity: ${exp.quantity}` : ""
          }`
      )
      .join("\n");

    const prompt = `
You are a financial advisor specializing in farm expense management. Summarize the following expenses by category for the month of ${input.month}. 
Provide insights into where the money is going and suggest areas for potential optimization.

Expenses:
${expensesText}
`;

    // ✅ Use generateContent method
    const response = await this.model.generateContent(prompt);

    // Access the generated text
    return {
      summary: response.response?.text() || "", // fallback in case text is missing
    };
  }
}
