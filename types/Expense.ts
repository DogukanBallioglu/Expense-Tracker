export type Category =
    | "food"
    | "transport"
    | "shopping"
    | "salary"
    | "health"
    | "entertainment"
    | "other";

export type TransactionType =
    | "income"
    | "expense";

export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category;
    type: TransactionType;
    date: string;
}