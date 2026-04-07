import { useQuery } from '@tanstack/react-query';
import { fetchOverview } from '../api/supervision';

export default function Dashboard() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['supervision'],
    queryFn: fetchOverview,
    refetchInterval: 2000,
  });

  if (isLoading) return <div className="page-loading">Loading overview...</div>;
  if (isError)
    return (
      <div className="page-error">
        Failed to load overview
        <button className="retry-btn" onClick={() => refetch()}>Retry</button>
      </div>
    );

  const cards = [
    { label: 'Total Devices', value: data.totalDevices, className: 'card-blue' },
    { label: 'Online Devices', value: data.onlineDevices, className: 'card-green' },
    { label: 'Active Sensors', value: data.activeSensors, className: 'card-teal' },
    { label: 'Total Alarms', value: data.activeAlarms, className: 'card-red' },
    { label: 'Lots In Transit', value: data.lotsInTransit, className: 'card-orange' },
  ];

  return (
    <div className="page">
      <h2 className="page-title">Dashboard</h2>
      <div className="card-grid">
        {cards.map((card) => (
          <div key={card.label} className={`stat-card ${card.className}`}>
            <span className="stat-value">{card.value}</span>
            <span className="stat-label">{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
