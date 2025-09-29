import React from 'react';
import { useFavorites } from '../context/FavoritesContext';

export default function LaunchCard({ launch, onOpen }) {
    const { favorites, toggle } = useFavorites();
    const isFav = favorites.includes(launch.id);

    console.log(launch);

    console.log(launch.name);   // e.g., "Kwajalein Atoll"
    console.log(launch.locality); // e.g., "Omelek Island"
    console.log(launch.region);

    const date = new Date(launch.date_utc).toLocaleString();
    const year = new Date(launch.date_utc).getFullYear();


    return (
        <article className="card">
            <div className="card-header">
                <h3>{launch.name}</h3>
                <button aria-pressed={isFav} onClick={() => toggle(launch.id)}>
                    {isFav ? '★' : '☆'}
                </button>
            </div>
            <p className="date">{date}</p>
            <div>
                <span className="badge">{launch.rocket || 'TBD'}</span>
                <span className="badge_year">{year}</span>
                <span className="badge">{launch.success === null ? 'TBD' : (launch.success ? 'Success' : 'Failed')}</span>
            </div>
            <button className="details" onClick={() => onOpen(launch)}>View details</button>
        </article>
    );
}
