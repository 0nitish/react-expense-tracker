export type SortBy = "date-asc" | "date-desc" | "price-desc" | "price-asc";
export type Category = "food" | "travel" | "bills" | "shopping" | "groceries" | "other";
export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category
    date: string
}