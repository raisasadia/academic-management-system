import Icon from './Icon';

// Search box with a magnifier on the left and a cross (reset) button on the right.
export default function SearchInput({ value, onChange, placeholder = "Search...", className = "" }) {
    return (
        <div className={`relative ${className}`}>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                <Icon name="search" className="h-4 w-4" />
            </span>

            <input
                type="text"
                className="field pl-9 pr-9"
                placeholder={placeholder}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted transition hover:bg-canvas hover:text-ink"
                >
                    <Icon name="close" className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}