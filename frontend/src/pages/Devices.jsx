import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDevices } from '../api/devices';
import DataTable from '../components/DataTable';
import { deviceStatusClass, badge } from '../utils/badges';

const columns = [
  { key: 'id', header: 'ID', className: 'cell-mono' },
  { key: 'name', header: 'Name' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span className={`badge ${badge(deviceStatusClass, row.status)}`}>
        {row.status}
      </span>
    ),
  },
  {
    key: 'lastSeen',
    header: 'Last Seen',
    className: 'cell-mono',
    render: (row) => new Date(row.lastSeen).toLocaleString(),
  },
];

const statusOptions = ['all', 'online', 'offline', 'error'];

export default function Devices() {
  const [statusFilter, setStatusFilter] = useState('all');
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['devices'],
    queryFn: fetchDevices,
    refetchInterval: 2000,
  });

  if (isLoading) return <div className="page-loading">Loading devices...</div>;
  if (isError)
    return (
      <div className="page-error">
        Failed to load devices
        <button className="retry-btn" onClick={() => refetch()}>Retry</button>
      </div>
    );

  const filtered = statusFilter === 'all'
    ? data
    : data.filter((d) => d.status === statusFilter);

  return (
    <div className="page">
      <h2 className="page-title">Devices</h2>
      <div className="filter-bar">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {statusOptions.map((opt) => (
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
