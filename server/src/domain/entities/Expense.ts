import { z } from "zod";

export interface Expense {
  id: number;
  date: string; // YYYY-MM-DD
  category: string;
  cost: number;
  notes?: string;
  quantity?: number;
  unit?: string;
}

export const ExpenseSchema = z.object({
  category: z
    .string()
    .describe("The expense category (e.g., water, seed, medicine)."),
  cost: z.number().describe("The cost of the expense."),
  quantity: z
    .number()
    .optional()
    .describe("The quantity of the item purchased."),
});

export const SummarizeExpensesInputSchema = z.object({
  month: z
    .string()
    .describe("The month for which to summarize expenses (e.g., YYYY-MM)."),
  expenses: z
    .array(ExpenseSchema)
    .describe("A list of expenses for the month."),
});

export type SummarizeExpensesInput = z.infer<
  typeof SummarizeExpensesInputSchema
>;

export const SummarizeExpensesOutputSchema = z.object({
  summary: z
    .string()
    .describe("A summary of expenses by category for the specified month."),
});

export type SummarizeExpensesOutput = z.infer<
  typeof SummarizeExpensesOutputSchema
>;
