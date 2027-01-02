// src/components/SearchBar.tsx
interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    ariaLabel?: string;
}

export default function SearchBar({
    value,
    onChange,
    placeholder = "Search...",
    ariaLabel = "Search input",
}: SearchBarProps) {
    return (
        <div className="relative">
            <input
                type="text"
                role="searchbox"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-9 text-sm text-gray-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                    className="absolute top-[15%] right-[10%] *:rounded px-1.5 py-0.5 text-sm text-blue-500 hover:bg-gray-100 hover:text-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                    X
                </button>
            )}
        </div>
    );
}