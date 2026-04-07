import { useQuery } from '@tanstack/react-query';
import { fetchLots, fetchLotMap } from '../api/lots';
import FactoryMap from '../components/FactoryMap';
import DataTable from '../components/DataTable';
import { lotStatusClass, badge } from '../utils/badges';

const columns = [
  { key: 'id', header: 'ID', className: 'cell-mono' },
  { key: 'rfidTag', header: 'RFID Tag', className: 'cell-mono' },
  { key: 'destination', header: 'Destination' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span className={`badge ${badge(lotStatusClass, row.status)}`}>
        {row.status}
      </span>
    ),
  },
];

export default function LotTracking() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['lots'],
    queryFn: fetchLots,
    refetchInterval: 2000,
  });

  const {
    data: mapData,
    isLoading: mapLoading,
    isError: mapError,
  } = useQuery({
    queryKey: ['lots-map'],
    queryFn: fetchLotMap,
    refetchInterval: 2000,
  });

  if (isLoading) return <div className="page-loading">Loading lots...</div>;
  if (isError)
    return (
      <div className="page-error">
        Failed to load lots
        <button className="retry-btn" onClick={() => refetch()}>Retry</button>
      </div>
    );

  return (
    <div className="page">
      <h2 className="page-title">Lot Tracking</h2>

      <div className="factory-map-card">
        {mapLoading && <div className="page-loading">Loading map...</div>}
        {mapError && <div className="page-error">Failed to load map</div>}
        {mapData && (
          <FactoryMap
            stations={mapData.stations}
            connections={mapData.connections}
            lots={mapData.lots}
          />
        )}
      </div>

      <DataTable columns={columns} data={data} />
    </div>
  );
}
