import type { Category } from "../types/index";

export type Badgecolor = "blue" | "green" | "amber" | "red" | "yellow" | "pink";
const categoryColor: Record<Category, Badgecolor> = {
    food: 'green',
    groceries: 'yellow',
    bills: 'red',
    shopping: 'amber',
    travel: 'blue',
    other: "pink",
};
export default categoryColor;