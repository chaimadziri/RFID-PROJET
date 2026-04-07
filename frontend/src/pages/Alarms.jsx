import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAlarms } from '../api/alarms';
import DataTable from '../components/DataTable';
import { alarmSeverityClass, badge } from '../utils/badges';

const columns = [
  { key: 'id', header: 'ID', className: 'cell-mono' },
  {
    key: 'severity',
    header: 'Severity',
    render: (row) => (
      <span className={`badge ${badge(alarmSeverityClass, row.severity)}`}>
        {row.severity}
      </span>
    ),
  },
  { key: 'message', header: 'Message' },
  {
    key: 'timestamp',
    header: 'Timestamp',
    className: 'cell-mono',
    render: (row) => new Date(row.timestamp).toLocaleString(),
  },
];

const severityOptions = ['all', 'low', 'medium', 'high', 'critical'];

export default function Alarms() {
  const [severityFilter, setSeverityFilter] = useState('all');
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['alarms'],
    queryFn: fetchAlarms,
    refetchInterval: 2000,
  });

  if (isLoading) return <div className="page-loading">Loading alarms...</div>;
  if (isError)
    return (
      <div className="page-error">
        Failed to load alarms
        <button className="retry-btn" onClick={() => refetch()}>Retry</button>
      </div>
    );

  const filtered = severityFilter === 'all'
    ? data
    : data.filter((a) => a.severity === severityFilter);

  return (
    <div className="page">
      <h2 className="page-title">Alarms</h2>
      <div className="filter-bar">
        <label htmlFor="severity-filter">Severity</label>
        <select
          id="severity-filter"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          {severityOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'all' ? 'All' : opt.charAt(0).toUpperCase() + opt.slice(1)}
            </option>
          ))}
        </select>
      </div>
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
