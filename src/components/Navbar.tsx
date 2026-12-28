import { NavLink } from "react-router";
import type { ActiveTab } from "../types";
interface NavProps {
    brandName: string;
    links: { id: ActiveTab, label: string }[];
    favoriteCount: number;


}

const Navbar = ({ brandName, links, favoriteCount }: NavProps) => {
    const styleNavBar = (isActive: boolean) =>
        `px-4 py-2 rounded-md transition-colors ${isActive
            ? "text-blue-600 font-bold bg-blue-50"
            : "text-gray-600 hover:text-blue-600 hover:bg-gray-100"
        }`


    return (
        <nav className="flex justify-between rounded-md px-6 py-4 bg-white border-b border-slate-200 items-center">
            <span className="font-bold text-lg">{brandName}</span>
            <ul className="flex justify-between gap-4  " >
                <li> <NavLink end to="/" className={({ isActive }) => styleNavBar(isActive)}>Explore</NavLink></li>
                {links.map((l) => (
                    <li>
                        <NavLink end to={l.id} className={({ isActive }) => styleNavBar(isActive)}>{l.label}{l.id === 'favorite' ? `:${favoriteCount}` : ``}</NavLink>
                    </li>
                ))
                }


            </ul>

        </nav>
    )
}

export default Navbar;