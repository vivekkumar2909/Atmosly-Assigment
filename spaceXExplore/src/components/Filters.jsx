import React from 'react';

export default function Filters({ search, setSearch, year, setYear, successOnly, setSuccessOnly, showFavorites, setShowFavorites }) {
    return (
        <form className="filters" onSubmit={(e) => e.preventDefault()}>
            <input className='searchBar' aria-label="Search missions" placeholder="e.g Starlink, CRS, Demo ..." value={search} onChange={e => setSearch(e.target.value)} />
            <select className='searchBar' aria-label="Year" value={year} onChange={e => setYear(e.target.value)}>
                <option value="">All years</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
            </select>
            <label>
                <input type="checkbox" checked={successOnly} onChange={e => setSuccessOnly(e.target.checked)} />
                Successful only
            </label>
            <label>
                <input type="checkbox" checked={showFavorites} onChange={e => setShowFavorites(e.target.checked)} />
                Show favorites
            </label>
        </form>
    );
}
