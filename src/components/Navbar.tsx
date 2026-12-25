import type { ActiveTab } from "../types";

interface NavProps {
    brandName: string;
    links: { id: ActiveTab, label: string }[];
    onTabChange: (tab: ActiveTab) => void;
    activeTab: ActiveTab;


}

const Navbar = ({ brandName, links, onTabChange, activeTab }: NavProps) => {
    return (
        <nav className="flex justify-between rounded-md px-6 py-4 bg-white border-b border-slate-200 items-center">
            <span className="font-bold text-lg">{brandName}</span>
            <ul className="flex justify-between gap-4  border-b-2 border-dotted" >
                {links.map((l) => (
                    <li onClick={() => onTabChange(l.id)} className={`hover:underline hover:text-blue-600 hover:cursor-pointer transition-colors ${l.id === activeTab ? "text-blue-400" : "text-black-200"}`} key={l.id}>{l.label}</li>)

                )}
            </ul>
        </nav>
    )
}

export default Navbar;