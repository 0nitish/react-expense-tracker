type Variant = "primary" | "secondary" | "danger";

interface ButtonProps {
    label: string;
    variant?: Variant;
    type?: "button" | "submit";
    onClick?: () => void;
};
const variantStyles: Record<Variant, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-800',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-400',
    danger: 'bg-red-600 text-white hover:bg-red-800',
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
            className={`px-4 py-2  rounded-md font-medium transition-colors ${variantStyles[variant]}`}
            onClick={onClick}
        >
            {label}
        </button>
    );
};


export default Button;
