import type { ReactNode } from "react";

function MovieCard({ children }:
    { children: ReactNode }) {
    return (
        <div className="flex flex-col justify-between gap-2 p-4 hover:scale-102 transition-transform shadow-md hover:shadow-[0_-4px_10px_rgba(0,200,0,.5)] rounded-md">
            {children}
        </div>
    );
}
function MovieCardHeader({ title, children }: { title: string, children: ReactNode }) {

    return (
        <div className="flex justify-between items-center ">
            <span className="text-md  font-bold text-black-500">{title}</span>

            {children}
        </div>
    );
}
function MovieCardBody({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col justify-between items-center">
            {children}
        </div>
    );
}
function MovieCardFooter({ children }: { children?: ReactNode }) {
    return (
        <div className="flex justify-items-start gap-1  w-[95%] flex-wrap">
            {children}
        </div>

    );
}

MovieCard.Header = MovieCardHeader;
MovieCard.Body = MovieCardBody;
MovieCard.Footer = MovieCardFooter;

export { MovieCard }; 
