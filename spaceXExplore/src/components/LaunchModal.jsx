import React from 'react';

export default function LaunchModal({ launch, onClose }) {
    const patch = launch.links?.patch?.small;
    return (
        <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-content">
                <button aria-label="Close" onClick={onClose}>×</button>
                {patch && <img src={patch} alt={`${launch.name} patch`} />}
                <h2>{launch.name}</h2>
                <p>{launch.details || 'No details available.'}</p>
                <p><strong>Rocket:</strong> {launch.rocket}</p>
                <p>
                    {launch.links?.wikipedia && <a href={launch.links.wikipedia} target="_blank" rel="noreferrer">Wikipedia</a>}
                    {' '}
                    {launch.links?.webcast && <a href={launch.links.webcast} target="_blank" rel="noreferrer">Webcast</a>}
                </p>
            </div>
        </div>
    );
}
