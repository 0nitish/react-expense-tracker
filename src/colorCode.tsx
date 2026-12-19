import type { Category, Badgecolor } from "./types";


const categoryColor: Record<Category, Badgecolor> = {
    food: 'green',
    groceries: 'yellow',
    bills: 'red',
    shopping: 'amber',
    travel: 'blue',
    other: "pink",
};
export default categoryColor;