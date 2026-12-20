function SearchBar({
    value = "",
    onChange = () => { },
    placeholder = "Search...",
}) {
    return (
        <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="border rounded-lg px-3 py-2 w-full"
        />
    );
}

export default SearchBar;