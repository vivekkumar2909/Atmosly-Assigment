import React, { useEffect, useState, useMemo } from 'react';
import { fetchLaunches } from '../api/launches';
import Filters from '../components/Filters';
import LaunchCard from '../components/LaunchCard';
import LaunchModal from '../components/LaunchModal';
import useDebounce from '../hooks/useDebounce';
import { useFavorites } from '../context/FavoritesContext';
import SkeletonCard from '../components/SkeletonCard';
import "./../../src/index.css";

export default function Home() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [year, setYear] = useState('');
    const [successOnly, setSuccessOnly] = useState(false);
    const [showFavorites, setShowFavorites] = useState(false);
    const [selected, setSelected] = useState(null);

    // ✅ pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const debouncedSearch = useDebounce(search, 350);
    const { favorites } = useFavorites();

    useEffect(() => {
        fetchLaunches()
            .then(json => { setData(json); setLoading(false); })
            .catch(err => { setError(err.message); setLoading(false); });
    }, []);

    const filtered = useMemo(() => {
        let list = data;
        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            list = list.filter(l => l.name && l.name.toLowerCase().includes(q));
        }
        if (year) {
            list = list.filter(l => new Date(l.date_utc).getFullYear().toString() === year);
        }
        if (successOnly) list = list.filter(l => l.success === true);
        if (showFavorites) list = list.filter(l => favorites.includes(l.id));
        return list.sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc));
    }, [data, debouncedSearch, year, successOnly, showFavorites, favorites]);

    // ✅ pagination logic
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filtered.slice(startIndex, startIndex + itemsPerPage);

    if (loading) return <div className="grid">{Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}</div>;
    if (error) return <div role="alert">Error: {error}</div>;

    return (
        <main>
            <h1>Atmosly · SpaceX Mission Explorer</h1>
            <div className='subheading'>
                Fetch real data from the SpaceX public API, Filter, explore, and favorites launches.
            </div>

            <Filters className=" " search={search} setSearch={setSearch} year={year} setYear={setYear}
                successOnly={successOnly} setSuccessOnly={setSuccessOnly}
                showFavorites={showFavorites} setShowFavorites={setShowFavorites} />

            {filtered.length === 0 ? <p className="no_option"><p>No launches found.</p></p> : (
                <>
                    <section className="grid">
                        {paginatedData.map(launch => (
                            <LaunchCard key={launch.id} launch={launch} onOpen={setSelected} />
                        ))}
                    </section>

                    {/* ✅ Pagination Controls */}
                    <div className="pagination">
                        <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
                        <span>Page {currentPage} of {totalPages}</span>
                        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
                    </div>
                </>
            )}

            {selected && <LaunchModal launch={selected} onClose={() => setSelected(null)} />}
        </main>
    );
}
