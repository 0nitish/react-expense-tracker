interface NavProps {
    brandName: string;
    links: { id: number, label: string }[];

}

const Navbar = ({ brandName, links }: NavProps) => {
    return (
        <nav className="flex justify-between rounded-md px-6 py-4 bg-white border-b border-slate-200 items-center">
            <span className="font-bold text-lg">{brandName}</span>
            <ul className="flex justify-between">
                {links.map((l) => (<li key={l.id}>{l.label}</li>))}
            </ul>
        </nav>
    )
}

export default Navbar;