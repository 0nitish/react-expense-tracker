import type { Badgecolor } from "../utility/colorCode";

interface BadgeProps {
    text: string
    color?: Badgecolor
};
const colorMap: Record<Badgecolor, string> = {

    green: "bg-green-100 text-green-700",
    amber: "bg-amber-100 text-amber-700",
    blue: "bg-blue-100 text-blue-700",
    red: "bg-red-100 text-red-700",
    yellow: "bg-yellow-100 text-yellow-700",
    pink: "bg-pink-100 text-pink-700"
};
const Badge = ({ text, color = "blue" }: BadgeProps) => {

    return (
        <span className={`${colorMap[color]} 
        inline-block px-1 py-0.5 text-xs font-md 
        rounded-full shrink-0  `}>
            {text}
        </span>
    )
}

export default Badge;