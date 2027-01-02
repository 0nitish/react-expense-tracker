import { NavLink } from "react-router";
import type { ActiveTab } from "../types/index";
import useFavoriteContext from "../context/favoriteContext";
interface NavProps {
    brandName: string;
    links: { id: ActiveTab, label: string }[];


}

const Navbar = ({ brandName, links }: NavProps) => {
    const styleNavBar = (isActive: boolean) =>
        `px-4 py-2 rounded-md transition-colors ${isActive
            ? "text-blue-600 font-bold bg-blue-50"
            : "text-gray-600 hover:text-blue-600 hover:bg-gray-100"
        }`;
    const { favorites } = useFavoriteContext();



    return (
        <header>
            <nav className="flex justify-between rounded-md px-6 py-4 bg-white border-b border-slate-200 items-center">
                <NavLink end to="/" className='hover:cursor-pointer   select-none'>
                    <span className="font-bold text-lg">{brandName}</span>
                </NavLink>
                <ul className="flex justify-between gap-4  " >

                    {links.map((l) => (
                        <li>
                            <NavLink end to={l.id === 'show' ? '/' : l.id}
                                className={({ isActive }) => styleNavBar(isActive)}>
                                {l.label}{l.id === 'favorite' ? `:${favorites.length}` : ``}
                            </NavLink>
                        </li>
                    ))
                    }


                </ul>

            </nav>
        </header>
    )
}

export default Navbar;