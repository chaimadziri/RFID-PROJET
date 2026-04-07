import { useQuery } from '@tanstack/react-query';
import { fetchSensors } from '../api/sensors';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'id', header: 'ID', className: 'cell-mono' },
  {
    key: 'type',
    header: 'Type',
    className: 'cell-capitalize',
  },
  { key: 'value', header: 'Value', className: 'cell-mono' },
  { key: 'deviceId', header: 'Device ID', className: 'cell-mono' },
];

export default function Sensors() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['sensors'],
    queryFn: fetchSensors,
    refetchInterval: 2000,
  });

  if (isLoading) return <div className="page-loading">Loading sensors...</div>;
  if (isError)
    return (
      <div className="page-error">
        Failed to load sensors
        <button className="retry-btn" onClick={() => refetch()}>Retry</button>
      </div>
    );

  return (
    <div className="page">
      <h2 className="page-title">Sensors</h2>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
