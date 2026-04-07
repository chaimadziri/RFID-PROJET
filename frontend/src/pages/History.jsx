import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchHistory } from '../api/history';

const STATUS_COLORS = {
  'in-transit': 'badge-blue',
  arrived: 'badge-green',
  pending: 'badge-orange',
  error: 'badge-red',
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

const STATION_NAMES = {
  receiving: 'Receiving Dock',
  warehouseA: 'Warehouse A',
  warehouseB: 'Warehouse B',
  assemblyLine1: 'Assembly Line 1',
  assemblyLine3: 'Assembly Line 3',
  qualityControl: 'Quality Control',
  shippingDock: 'Shipping Dock',
};

export default function History() {
  const [expanded, setExpanded] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['history'],
    queryFn: fetchHistory,
    refetchInterval: 30000,
  });

  if (isLoading) return <div className="page-loading">Chargement de l'historique...</div>;
  if (isError)
    return (
      <div className="page-error">
        Échec du chargement de l'historique
        <button className="retry-btn" onClick={() => refetch()}>Réessayer</button>
      </div>
    );

  return (
    <div className="page">
      <h2 className="page-title">Historique des emplacements</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.2rem', fontSize: '0.9rem' }}>
        Snapshot automatique toutes les 30s · {data.length} enregistrement{data.length !== 1 ? 's' : ''}
      </p>

      {data.length === 0 && (
        <div className="page-loading">Aucun snapshot enregistré pour l'instant…</div>
      )}

      <div className="history-list">
        {data.map((snap) => (
          <div key={snap.id} className="history-card">
            <button
              className="history-card-header"
              onClick={() => setExpanded(expanded === snap.id ? null : snap.id)}
            >
              <div className="history-card-meta">
                <span className="history-timestamp">🕐 {formatDate(snap.timestamp)}</span>
                <span className="history-count">{snap.lots.length} lots</span>
              </div>
              <span className="history-chevron">{expanded === snap.id ? '▲' : '▼'}</span>
            </button>

            {expanded === snap.id && (
              <div className="history-card-body">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>ID Lot</th>
                      <th>Tag RFID</th>
                      <th>Station actuelle</th>
                      <th>Station suivante</th>
                      <th>Progression</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {snap.lots.map((lot) => (
                      <tr key={lot.id}>
                        <td className="cell-mono">{lot.id}</td>
                        <td className="cell-mono">{lot.rfidTag}</td>
                        <td>{STATION_NAMES[lot.currentStation] ?? lot.currentStation}</td>
                        <td>{lot.nextStation ? (STATION_NAMES[lot.nextStation] ?? lot.nextStation) : '—'}</td>
                        <td>
                          <div className="progress-bar-wrap">
                            <div
                              className="progress-bar-fill"
                              style={{ width: `${Math.round(lot.progress * 100)}%` }}
                            />
                            <span className="progress-bar-label">{Math.round(lot.progress * 100)}%</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${STATUS_COLORS[lot.status] ?? ''}`}>
                            {lot.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
