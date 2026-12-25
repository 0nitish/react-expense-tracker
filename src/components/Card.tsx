import type { ReactNode } from "react";
interface CardProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
};

const Card = ({ title, subtitle, children }: CardProps) => {
    return (
        <div className='bg-white rounded-xl border-2 border-red-200 shadow-xl p-4'>
            <h3 className="font-extrabold">{title}</h3>
            {subtitle && <p>{subtitle}</p>}
            {children}

        </div>
    )

};

export default Card;