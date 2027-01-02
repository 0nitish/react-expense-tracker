type Variant = "primary" | "secondary" | "danger";

interface ButtonProps {
    label: string;
    variant?: Variant;
    type?: "button" | "submit";
    onClick?: () => void;
};
const variantStyles: Record<Variant, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-800',
    secondary: 'bg-gray-400 text-gray-800 hover:bg-gray-400',
    danger: 'bg-[rgb(200,50,50)] text-white hover:bg-red-500',
};
const Button = ({
    label,
    variant = 'primary',
    type = 'button',
    onClick,
}: ButtonProps) => {
    return (
        <button
            type={type}
            className={`px-4 py-2 rounded-md font-medium 
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-blue-600 focus-visible:ring-offset-2
                transition-colors ${variantStyles[variant]}`}
            onClick={onClick}
            aria-label={label}
        >
            {label}
        </button>
    );
};


export default Button;
