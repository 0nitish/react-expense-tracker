export type Category = "food" | "travel" | "bills" | "shopping" | "groceries" | "other";
export type Badgecolor = "blue" | "green" | "amber" | "red" | "yellow" | "pink";
export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category
    date?: string
}