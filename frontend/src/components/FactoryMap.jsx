import { useMemo, useRef, useEffect } from 'react';

const STATUS_COLORS = {
  'in-transit': '#007aff',
  arrived: '#34c759',
  pending: '#ff9500',
  error: '#ff3b30',
};

function getLotPosition(lot, stationMap) {
  const current = stationMap[lot.currentStation];
  if (!current) return null;

  if (!lot.nextStation || lot.progress === 0) {
    return { x: current.x, y: current.y };
  }

  const next = stationMap[lot.nextStation];
  if (!next) return { x: current.x, y: current.y };

  return {
    x: current.x + (next.x - current.x) * lot.progress,
    y: current.y + (next.y - current.y) * lot.progress,
  };
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function FactoryMap({ stations, connections, lots }) {
  const stationMap = useMemo(() => {
    const map = {};
    for (const s of stations) {
      map[s.id] = s;
    }
    return map;
  }, [stations]);

  const dotRefs = useRef({});
  const prevPositions = useRef({});
  const animFrame = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1800;
    const targets = {};
    for (const lot of lots) {
      const pos = getLotPosition(lot, stationMap);
      if (pos) targets[lot.id] = pos;
    }

    function tick(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = easeInOut(t);
      for (const lot of lots) {
        const target = targets[lot.id];
        if (!target) continue;
        const prev = prevPositions.current[lot.id] || target;
        const x = prev.x + (target.x - prev.x) * ease;
        const y = prev.y + (target.y - prev.y) * ease;
        const refs = dotRefs.current[lot.id];
        if (refs?.dot) {
          refs.dot.setAttribute('cx', x);
          refs.dot.setAttribute('cy', y);
        }
        if (refs?.glow) {
          refs.glow.setAttribute('cx', x);
          refs.glow.setAttribute('cy', y);
        }
      }
      if (t < 1) {
        animFrame.current = requestAnimationFrame(tick);
      } else {
        prevPositions.current = targets;
      }
    }

    animFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame.current);
  }, [lots, stationMap]);

  return (
    <svg
      className="factory-map"
      viewBox="0 0 1000 400"
      preserveAspectRatio="xMidYMid meet"
    >
      {connections.map((conn) => {
        const from = stationMap[conn.from];
        const to = stationMap[conn.to];
        if (!from || !to) return null;
        return (
          <line
            key={`${conn.from}-${conn.to}`}
            className="map-connection"
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
          />
        );
      })}

      {stations.map((station) => (
        <g key={station.id} className="map-station">
          <circle cx={station.x} cy={station.y} r={28} />
          <text x={station.x} y={station.y + 46} textAnchor="middle">
            {station.name}
          </text>
        </g>
      ))}

      {lots.map((lot) => {
        const color = STATUS_COLORS[lot.status] || '#8e8e93';
        return (
          <g key={lot.id}>
            {lot.status === 'in-transit' && (
              <circle
                ref={(el) => {
                  if (!dotRefs.current[lot.id]) dotRefs.current[lot.id] = {};
                  dotRefs.current[lot.id].glow = el;
                }}
                className="lot-dot-glow"
                r={12}
                fill={color}
                opacity={0.25}
              />
            )}
            <circle
              ref={(el) => {
                if (!dotRefs.current[lot.id]) dotRefs.current[lot.id] = {};
                dotRefs.current[lot.id].dot = el;
              }}
              className="lot-dot"
              r={7}
              fill={color}
            >
              <title>{`${lot.id} (${lot.rfidTag}) — ${lot.status}`}</title>
            </circle>
          </g>
        );
      })}
    </svg>
  );
}
