export type Category = "food" | "travel" | "bills" | "shopping" | "groceries" | "other";
export type Badgecolor = "blue" | "green" | "amber" | "red" | "yellow" | "pink";
export type SortBy = "date-asc" | "date-desc" | "price-desc" | "price-asc";
export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category
    date: string
}

export interface Show {
    id: number;
    name: string;
    language: string | null;
    genres: string[];
    premiered: string | null;
    rating: {
        average: number | null;
    };
    image: {
        medium: string;
        original: string;
    } | null;
    summary?: string | null;
    status?: string | null;
}

export interface TvMazeSearchResult {
    score: number;
    show: Show;
}
export type ActiveTab = "expense" | "show" | "favorite";


export interface IsFavorite {
    isFavorite: (id: number) => boolean;
}
export interface ToggleFavorite {
    toggleFavorite: (show: Show) => void;
}