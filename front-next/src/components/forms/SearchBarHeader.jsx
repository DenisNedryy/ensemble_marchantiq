"use client";

export function SearchBarHeader({ onUpdate, closeSearchBarMenu }) {
    function handleSubmit(e) {
        e.preventDefault();
        const value = e.target.elements["searchBar-header"].value.trim();
        if (!value) return;

        onUpdate(value);
        e.target.reset();
        closeSearchBarMenu();
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="searchBar-header" placeholder="Que recherchez-vous ?" />
            <button type="submit">
                <i className="fa-solid fa-magnifying-glass"></i>
            </button>
        </form>
    );
}